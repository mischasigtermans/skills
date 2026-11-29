import type { PluginAPI } from '@ampcode/plugin'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

export const description =
	"Runs the project's own Pint on each PHP file the agent edits, never Blade, and tells the agent when Pint changed the file."

const PHP = /\.php$/
const SKIP = /\.blade\.php$|\/vendor\//

// The nearest folder above the file that has its own vendor/bin/pint: that's the project whose config applies.
function projectWithPint(path: string) {
	for (let dir = dirname(path); dirname(dir) !== dir; dir = dirname(dir)) {
		if (existsSync(join(dir, 'vendor/bin/pint'))) return dir
	}
	return null
}

export default function (amp: PluginAPI) {
	amp.on('tool.result', (event) => {
		if (event.status !== 'done') return
		const formatted: string[] = []
		for (const uri of amp.helpers.filesModifiedByToolCall(event) ?? []) {
			const path = amp.helpers.filePathFromURI(uri)
			if (!PHP.test(path) || SKIP.test(path) || !existsSync(path)) continue
			const root = projectWithPint(path)
			if (!root) continue
			const before = readFileSync(path, 'utf8')
			const run = spawnSync(join(root, 'vendor/bin/pint'), [path], { cwd: root, timeout: 60_000, encoding: 'utf8' })
			if (run.status !== 0) {
				amp.logger.log(`pint failed on ${path}: ${run.stderr || run.stdout}`)
				continue
			}
			if (readFileSync(path, 'utf8') !== before) formatted.push(path)
		}
		if (!formatted.length) return
		const note = `Pint reformatted ${formatted.join(', ')} after this edit. Read it again before the next edit to it.`
		const output = event.output
		return {
			status: 'done',
			output:
				typeof output === 'string'
					? `${output}\n\n${note}`
					: output && typeof output === 'object' && !Array.isArray(output)
						? { ...output, pint: note }
						: note,
		}
	})
}
