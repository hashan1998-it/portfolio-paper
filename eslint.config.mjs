import js from '@eslint/js';
import next from '@next/eslint-plugin-next';
import { defineConfig } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import hooks from 'eslint-plugin-react-hooks';
import ts from 'typescript-eslint';
import path from 'node:path';

// DOC-007 §8.6. Check source paths without requiring imports to exist on disk.
function allows(source, specifier) {
  const [area, feature, layer] = source.split('/');
  const inFeature = area === 'features';
  const domain = inFeature && layer === 'domain';
  const appLogic = inFeature && layer === 'application';
  const alias = specifier.startsWith('@/');
  if (!alias && !specifier.startsWith('.')) {
    if (specifier.startsWith('/') || specifier.startsWith('src/')) return false;
    return (
      !domain &&
      !(appLogic && /^(react|react-dom|next)(\/|$)|^node:/.test(specifier))
    );
  }

  const target = path.posix
    .normalize(
      alias
        ? specifier.slice(2)
        : path.posix.join(path.posix.dirname(source), specifier),
    )
    .replace(/\.[cm]?[jt]sx?$/, '');
  const [to, name, part, sub] = target.split('/');
  const own = area === to && (!inFeature || feature === name);
  if (!alias && !own) return false;
  const foundation = to === 'shared' && ['utils', 'types'].includes(name);
  const publicFeature =
    to === 'features' &&
    name &&
    !sub &&
    (!part || ['index', 'types', 'client', 'server'].includes(part));
  if (area === 'app')
    return (
      own ||
      publicFeature ||
      to === 'composition' ||
      (to === 'shared' && name === 'ui')
    );
  if (area === 'composition')
    return (
      own ||
      publicFeature ||
      to === 'infrastructure' ||
      (to === 'features' && ['application', 'infrastructure'].includes(part))
    );
  if (area === 'shared')
    return (
      own &&
      (feature !== 'ui' || name === 'ui' || foundation || name === 'hooks')
    );
  if (area === 'infrastructure') return own || foundation;
  if (!inFeature) return to !== 'features' || publicFeature;
  if (domain) return foundation || (own && part === 'domain');
  if (appLogic)
    return foundation || (own && ['application', 'domain'].includes(part));
  if (layer === 'infrastructure')
    return (
      foundation ||
      to === 'infrastructure' ||
      (own && ['application', 'infrastructure', 'domain'].includes(part))
    );
  if (['ui', 'hooks'].includes(layer))
    return (
      foundation ||
      (to === 'shared' && name === 'ui') ||
      (own &&
        ['ui', 'hooks', 'application', 'types', 'validation'].includes(part))
    );
  return own || foundation;
}

const boundaries = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      blocked:
        'Dependency from {{source}} to {{target}} violates DOC-007 §8.6.',
    },
  },
  create(context) {
    const source = path
      .relative(path.join(import.meta.dirname, 'src'), context.filename)
      .split(path.sep)
      .join('/');
    function check(node) {
      const target = node?.value;
      if (typeof target === 'string' && !allows(source, target)) {
        context.report({
          node,
          messageId: 'blocked',
          data: { source, target },
        });
      }
    }
    return {
      'ImportDeclaration, ExportNamedDeclaration, ExportAllDeclaration, ImportExpression':
        (node) => check(node.source),
      TSImportType: (node) => check(node.source ?? node.argument?.literal),
      TSExternalModuleReference: (node) => check(node.expression),
      'CallExpression[callee.name="require"]': (node) =>
        check(node.arguments[0]),
    };
  },
};

export default defineConfig(
  js.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [
      ts.configs.strictTypeChecked,
      hooks.configs.flat.recommended,
      next.configs['core-web-vitals'],
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { architecture: { rules: { boundaries } } },
    rules: {
      'architecture/boundaries': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  prettier,
);
