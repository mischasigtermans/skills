import type { PluginAPI } from '@ampcode/plugin'
import { existsSync } from 'node:fs'
import { basename, dirname, join, relative } from 'node:path'

export const description =
	"Refuses edits to files Laravel Boost generates and to linter or formatter config, and git or Pint commands that skip hooks or sweep in other people's changes."

const LINT_CONFIG = /^(pint\.json|phpstan(\.dist)?\.neon(\.dist)?|\.prettierrc.*|prettier\.config\.[cm]?[jt]s|eslint\.config\.[cm]?[jt]s|\.eslintrc.*)$/i
const GENERATED = /^(AGENTS\.md|CLAUDE\.md|\.agents\/skills\/.+)$/

const NO_VERIFY = 'Never skip git hooks with --no-verify. Fix what the hook reports.'
const ADD_ALL = "Stage by path with git add <paths>. git add -A and git add . sweep in changes that aren't part of this work, such as another thread's."
const COMMIT_ALL = 'Commit by path with git commit -- <paths>, or stage by path first. git commit -a sweeps in every tracked change in the tree.'
const PINT_DIRTY = "Run Pint on the files you changed, by name: vendor/bin/pint a.php b.php. --dirty also formats other people's uncommitted files."
const PINT_BLADE = 'Never pint --blade: the Blade formatter moves whitespace around {{ }} and directives and changes the rendered text.'

// Options whose value is the next word, so the word after them is never read as a flag.
const GIT_GLOBAL_VALUE = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--exec-path'])
const COMMIT_LONG_VALUE = new Set(['--message', '--file', '--author', '--date', '--template', '--reuse-message', '--reedit-message', '--fixup', '--squash', '--cleanup', '--trailer', '--pathspec-from-file'])
const PREFIX = new Set(['sudo', 'command', 'time', 'nice', 'env', 'exec'])

function repoRoot(path: string) {
	for (let dir = dirname(path); ; dir = dirname(dir)) {
		if (existsSync(join(dir, '.git'))) return dir
		if (dirname(dir) === dir) return null
	}
}

// A heredoc body is text, not commands: a commit message may say 'git add -A'.
function withoutHeredocs(command: string) {
	const lines = command.split('\n')
	const kept: string[] = []
	let end: string | null = null
	for (const line of lines) {
		if (end !== null) {
			if (line.trim() === end) end = null
			continue
		}
		kept.push(line)
		const open = line.match(/<<-?\s*(['"]?)([A-Za-z_][A-Za-z0-9_]*)\1/)
		if (open) end = open[2]
	}
	return kept.join('\n')
}

// Splits a shell command into simple commands, each a list of words with quotes removed.
export function commands(command: string): string[][] {
	const result: string[][] = []
	let words: string[] = []
	let word = ''
	let inWord = false
	let quote: string | null = null
	const endWord = () => {
		if (inWord) words.push(word)
		word = ''
		inWord = false
	}
	const endCommand = () => {
		endWord()
		if (words.length) result.push(words)
		words = []
	}
	const text = withoutHeredocs(command)
	for (let i = 0; i < text.length; i++) {
		const c = text[i]
		if (quote) {
			if (c === quote) quote = null
			else if (c === '\\' && quote === '"' && i + 1 < text.length) word += text[++i]
			else word += c
		} else if (c === '"' || c === "'") {
			quote = c
			inWord = true
		} else if (c === '\\' && i + 1 < text.length) {
			word += text[++i]
			inWord = true
		} else if (/[;&|\n()`]/.test(c)) endCommand()
		else if (/\s/.test(c)) endWord()
		else {
			word += c
			inWord = true
		}
	}
	endCommand()
	return result
}

function gitArgs(words: string[]) {
	let i = 0
	while (i < words.length && (/^\w+=/.test(words[i]) || PREFIX.has(words[i]))) i++
	if (!/(^|\/)git$/.test(words[i] ?? '')) return null
	i++
	while (i < words.length && words[i].startsWith('-')) i += GIT_GLOBAL_VALUE.has(words[i]) ? 2 : 1
	return { sub: words[i], args: words.slice(i + 1) }
}

function commitFlags(args: string[]) {
	let all = false
	let noVerify = false
	for (let i = 0; i < args.length; i++) {
		const arg = args[i]
		if (arg === '--') break
		if (arg === '--all') all = true
		else if (arg === '--no-verify') noVerify = true
		else if (COMMIT_LONG_VALUE.has(arg)) i++
		else if (/^-[A-Za-z]/.test(arg)) {
			// A short group such as -am stops at the first letter that takes a value; -u and -S
			// take only an attached one, so they never consume the next word.
			for (let j = 1; j < arg.length; j++) {
				const c = arg[j]
				if ('mFCct'.includes(c)) {
					if (j === arg.length - 1) i++
					break
				}
				if (c === 'u' || c === 'S') break
				if (c === 'a') all = true
				if (c === 'n') noVerify = true
			}
		}
	}
	return { all, noVerify }
}

export function shellViolation(command: string): string | null {
	for (const words of commands(command)) {
		const git = gitArgs(words)
		if (git?.sub === 'commit') {
			const { all, noVerify } = commitFlags(git.args)
			if (noVerify) return NO_VERIFY
			if (all) return COMMIT_ALL
		}
		if (git?.sub === 'push' && git.args.includes('--no-verify')) return NO_VERIFY
		if (git?.sub === 'add' && git.args.some((a) => a === '.' || a === './' || a === '--all' || /^-[a-zA-Z]*A/.test(a))) return ADD_ALL
		if (words.some((w) => /(^|\/)pint$/.test(w))) {
			if (words.includes('--blade')) return PINT_BLADE
			if (words.includes('--dirty')) return PINT_DIRTY
		}
	}
	return null
}

export function editViolation(path: string, prompt: string): string | null {
	const root = repoRoot(path)
	if (root && existsSync(join(root, 'boost.json'))) {
		const rel = relative(root, path)
		if (GENERATED.test(rel)) {
			return `${rel} is generated by Laravel Boost: php artisan boost:update rewrites it from .ai/guidelines, .ai/skills and the packages' resources/boost. Change the source there, then run php artisan boost:update.`
		}
	}
	const name = basename(path)
	if (LINT_CONFIG.test(name) && !prompt.includes(name)) {
		return `${name} is linter or formatter config. Fix the code, not the config. If the config itself is wrong, ask the user; once their message names ${name}, the edit goes through.`
	}
	return null
}

export default function (amp: PluginAPI) {
	const prompts = new Map<string, string>()

	amp.on('agent.start', (event) => {
		prompts.set(String(event.thread.id), event.message)
	})

	amp.on('tool.call', (event) => {
		const prompt = prompts.get(String(event.thread.id)) ?? ''
		for (const uri of amp.helpers.filesModifiedByToolCall(event) ?? []) {
			const reason = editViolation(amp.helpers.filePathFromURI(uri), prompt)
			if (reason) return { action: 'reject-and-continue', message: reason }
		}
		const shell = amp.helpers.shellCommandFromToolCall(event)
		const reason = shell ? shellViolation(shell.command) : null
		if (reason) return { action: 'reject-and-continue', message: reason }
		return { action: 'allow' }
	})
}
