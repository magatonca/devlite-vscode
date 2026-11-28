// Categories and display names are only used by the offline preview.
export const galleryCategories = {
  web: ['Web e frontend', 'html css sass less javascript typescript react vue angular svelte next nuxt'],
  languages: ['Linguagens e backend', 'node express php laravel symfony python django flask fastapi java kotlin c cpp csharp go rust ruby swift dart lua shell powershell'],
  data: ['Bancos de dados', 'sql postgres mysql mariadb sqlite firebird mongo redis'],
  infra: ['Infraestrutura e controle de versão', 'docker compose kubernetes nginx apache git github gitlab terraform ansible'],
  tooling: ['Build e testes', 'jest vitest pytest phpunit make cmake gradle vite webpack babel eslint prettier npm yarn pnpm'],
  formats: ['Configuração, mídia e documentos', 'file json yaml xml config env markdown text pdf linuxPackage disk appImage image font archive audio'],
  folders: ['Pastas', '']
};

export const galleryNames = {
  file: 'Arquivo genérico', folder: 'Pasta genérica', root: 'Raiz do projeto',
  html: 'HTML', css: 'CSS', javascript: 'JavaScript', typescript: 'TypeScript',
  node: 'Node.js', next: 'Next.js', php: 'PHP', fastapi: 'FastAPI',
  c: 'C', cpp: 'C++', csharp: 'C#', lua: 'Lua', shell: 'Bash / Shell Script',
  powershell: 'PowerShell', sql: 'SQL', postgres: 'PostgreSQL', mysql: 'MySQL',
  mariadb: 'MariaDB', sqlite: 'SQLite', mongo: 'MongoDB', compose: 'Docker Compose',
  github: 'GitHub', gitlab: 'GitLab', json: 'JSON', yaml: 'YAML', xml: 'XML',
  env: 'ENV', text: 'TXT / Texto', pdf: 'PDF', pytest: 'Pytest', phpunit: 'PHPUnit',
  linuxPackage: 'DEB / RPM / Pacotes Linux', disk: 'ISO / Imagens de disco',
  appImage: 'AppImage', make: 'Makefile', cmake: 'CMake', eslint: 'ESLint',
  npm: 'NPM', pnpm: 'PNPM'
};
