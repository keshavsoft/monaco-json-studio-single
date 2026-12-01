#!/usr/bin/env node

const HELP = `Monaco JSON Studio Single · V14

Usage:
  npx monaco-json-studio-single --type <type> --out <folder> [--url <json-url>]

Options:
  --type <type>   Required. single | split-render | new-tab
  --out <folder>  Required. Output folder to generate
  --url <url>     Optional. Initial JSON URL (HTTP or HTTPS)
  --help, -h      Show this help

Examples:
  npx monaco-json-studio-single --type single --out ./studio
  npx monaco-json-studio-single --type split-render --out ./studio-split --url https://example.com/form.json
  npx monaco-json-studio-single --type new-tab --out ./studio-new-tab --url https://example.com/form.json

Options may appear in any order. --key=value syntax is also supported.
`;

function parseArgs(args) {
    const options = {};
    for (let index = 0; index < args.length; index += 1) {
        const token = args[index];
        if (token === '--help' || token === '-h') return { help: true };
        if (!token.startsWith('--')) throw new Error(`Unexpected argument: ${token}`);
        const [key, ...valueParts] = token.slice(2).split('=');
        if (!['type', 'out', 'url'].includes(key)) throw new Error(`Unknown option: --${key}`);
        if (Object.hasOwn(options, key)) throw new Error(`Option --${key} was provided more than once.`);
        const value = valueParts.length ? valueParts.join('=') : args[++index];
        if (!value || value.startsWith('--')) throw new Error(`Option --${key} requires a value.`);
        options[key] = value;
    }
    return options;
}

try {
    const options = parseArgs(process.argv.slice(2));
    if (options.help || process.argv.length === 2) {
        console.log(HELP);
        process.exit(0);
    }
    if (!options.out) throw new Error('Missing required option: --out <folder>.');
    if (!options.type) throw new Error('Missing required option: --type <single|split-render|new-tab>.');
    const type = options.type;
    const allowedTypes = ['single', 'split-render', 'new-tab'];
    if (!allowedTypes.includes(type)) throw new Error(`Invalid --type "${type}". Choose: ${allowedTypes.join(', ')}.`);
    if (options.url) {
        let parsed;
        try { parsed = new URL(options.url); }
        catch { throw new Error('--url must be an absolute HTTP or HTTPS URL.'); }
        if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('--url must use http:// or https://.');
    }
    const { createSingleStudio } = await import('../src/index.js');
    const output = createSingleStudio(options.url || '', options.out, type);
    console.log(`\nMonaco JSON Studio generated successfully.\nType: ${type}\nFolder: ${output}\nOpen: ${output}/index.html\n`);
} catch (error) {
    console.error(`\nError: ${error.message}\nRun with --help to see usage.\n`);
    process.exit(1);
}
