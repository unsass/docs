// ============================================================================================= //
//                                           PACKAGES                                            //
// ============================================================================================= //

import { readFileSync } from 'node:fs';

/** Documented packages: slug (URL and npm name) to display label. */
const labels: Record<string, string> = {
    breakpoint: 'Breakpoint',
    css: 'CSS',
    em: 'Em',
    rem: 'Rem',
    selector: 'Selector',
    string: 'String',
    types: 'Types',
    var: 'Var'
};

interface PackageManifest {
    dependencies?: Record<string, string>;
    peerDependencies?: Record<string, string>;
}

/** Reads the published manifest, installed as a devDependency, so the docs follow what npm ships. */
const manifest = (slug: string): PackageManifest => JSON.parse(
    readFileSync(new URL(`../node_modules/@unsass/${slug}/package.json`, import.meta.url), 'utf8')
);

/** A dependency links to its own docs when it has some, and is plain code otherwise. */
const dependencyLink = (name: string) => {
    const slug = name.replace(/^@unsass\//, '');

    return name !== slug && slug in labels ? `[\`${name}\`](/${slug}/getting-started)` : `\`${name}\``;
};

const list = (items: string[]) => items.length > 1
    ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
    : items.join('');

/** The install code group and the requirement callout of a package, as Markdown. */
function installBlock(slug: string): string {
    if (!(slug in labels)) {
        throw new Error(`Unknown package \`${slug}\` in an @install directive.`);
    }

    const { dependencies = {}, peerDependencies = {} } = manifest(slug);
    const name = `@unsass/${slug}`;
    // `>=1.95.0` reads as `>= 1.95.0`, as written in the guide.
    const sass = peerDependencies.sass?.replace(/^([<>=~^]+)\s*/, '$1 ');
    const dependsOn = Object.keys(dependencies).map(dependencyLink);
    const requirement = [
        labels[slug],
        dependsOn.length ? ` builds on ${list(dependsOn)} (installed automatically) and` : '',
        sass ? ` requires a Dart Sass compiler **\`${sass}\`**.` : ' has no Sass version requirement.'
    ].join('');

    return [
        '::: code-group',
        '',
        '```sh [npm]',
        `npm install ${name}`,
        '```',
        '',
        '```sh [yarn]',
        `yarn add ${name}`,
        '```',
        '',
        '```sh [pnpm]',
        `pnpm add ${name}`,
        '```',
        '',
        ':::',
        '',
        '::: warning Requirement',
        requirement,
        ':::'
    ].join('\n');
}

/** Expands every `<!-- @install <slug> -->` line of a Markdown source. */
export const expandPackageBlocks = (source: string) => source.replace(
    /^<!--\s*@install\s+([\w-]+)\s*-->$/gm,
    (_, slug: string) => installBlock(slug)
);
