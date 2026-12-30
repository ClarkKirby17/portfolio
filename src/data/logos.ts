// Logos by name. To add one, put its .svg in src/assets/logos and add a line here.
const files = import.meta.glob('../assets/logos/*.svg', { eager: true, import: 'default', query: '?url' }) as Record<string, string>;
const names: Record<string, string> = {
  Unity: 'unity', 'C#': 'csharp', React: 'react', 'Next.js': 'nextjs', TypeScript: 'typescript', 'Tailwind CSS': 'tailwindcss', Supabase: 'supabase', Capacitor: 'capacitor',
  Flutter: 'flutter', PHP: 'php', Python: 'python', PostgreSQL: 'postgresql', MySQL: 'mysql', Firebase: 'firebase', Figma: 'figma', Git: 'git', GitHub: 'github', LinkedIn: 'linkedin',
};
/** Black logos, which turn white in dark mode. */
const dark = ['Unity', 'Next.js', 'GitHub'];
export const logo = (name: string) => (names[name] ? { url: files[`../assets/logos/${names[name]}.svg`], flip: dark.includes(name) } : null);
