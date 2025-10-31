'use client';

import { useState } from 'react';

type TreeNode = {
  name: string;
  children?: TreeNode[];
};

const initialTree: TreeNode[] = [
  {
    name: 'user',
    children: [
      {
        name: 'Desktop',
        children: [
          {
            name: 'frontend',
            children: [
              { name: 'project-alpha', children: [ { name: 'app', children: [ { name: 'page.tsx' } ] }, { name: 'README.md' } ] },
              { name: 'project-beta', children: [ { name: 'src', children: [ { name: 'index.tsx' } ] } ] }
            ]
          },
          {
            name: 'backend',
            children: [
              { name: 'services', children: [ { name: 'userService.ts' }, { name: 'authService.ts' } ] },
              { name: 'controllers', children: [ { name: 'userController.ts' } ] },
              { name: 'models', children: [ { name: 'User.ts' } ] }
            ]
          },
          {
            name: 'api',
            children: [
              { name: 'v1', children: [ { name: 'users.ts' }, { name: 'auth.ts' } ] },
              { name: 'v2', children: [ { name: 'users.ts' } ] }
            ]
          }
        ]
      },
      {
        name: 'Applications',
        children: [
          { name: 'Chrome.app' },
          { name: 'VSCode.app' },
          { name: 'Figma.app' },
          {
            name: 'Utilities',
            children: [
              { name: 'Terminal.app' },
              { name: 'Activity Monitor.app' }
            ]
          },
          {
            name: 'DevTools',
            children: [
              { name: 'Postman.app' },
              { name: 'Insomnia.app' }
            ]
          }
        ]
      },
      {
        name: 'Downloads',
        children: [
          {
            name: 'Compressed',
            children: [
              { name: 'project.zip' },
              { name: 'backup.tar.gz' }
            ]
          },
          {
            name: 'Images',
            children: [
              { name: 'wallpaper.png' },
              { name: 'screenshot.jpg' }
            ]
          },
          {
            name: 'Documents',
            children: [
              { name: 'resume.pdf' },
              { name: 'spec.docx' }
            ]
          }
        ]
      }
    ]
  }
];

function isRouteGroup(name: string) {
  return name.startsWith('(') && name.endsWith(')');
}

function FolderNode({ node, parentPath = '', defaultExpanded = false }: { node: TreeNode; parentPath?: string; defaultExpanded?: boolean }) {
  const hasChildren = Array.isArray(node.children) && node.children.length > 0;
  const [expanded, setExpanded] = useState(defaultExpanded);

  if (!hasChildren) {
    const label = `📄 ${node.name}`;
    // Non-clickable leaf by default
    return (
      <li className="tree__leaf" role="treeitem">
        <span className="tree__file">{label}</span>
      </li>
    );
  }

  const isAppRoot = node.name === 'app';
  const nextBase = isRouteGroup(node.name)
    ? parentPath
    : isAppRoot
      ? ''
      : `${parentPath}/${node.name}`.replaceAll('//', '/');

  // No routing: ignore pages/dynamic for link generation

  return (
    <li className="tree__node" role="treeitem" aria-expanded={expanded}>
      <button
        className="tree__toggle"
        aria-label={`Toggle ${node.name}`}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? '▾' : '▸'}
      </button>
      <span className="tree__label">📁 {node.name}</span>
      <ul role="group" hidden={!expanded}>
        {node.children!.map((child) => (
          <FolderNode key={child.name} node={child} parentPath={nextBase} defaultExpanded={false} />
        ))}
      </ul>
    </li>
  );
}

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__brand">My App</div>
      <nav className="navbar__tree" aria-label="Project folders">
        <ul className="tree" role="tree">
          {initialTree.map((n) => (
            <FolderNode key={n.name} node={n} parentPath="" defaultExpanded={false} />
          ))}
        </ul>
      </nav>
    </header>
  );
}


