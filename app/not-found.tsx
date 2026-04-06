import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-ajax-white dark:bg-ajax-black">
      <div className="text-center">
        <h1 className="text-6xl font-extrabold text-ajax-purple mb-4">404</h1>
        <h2 className="text-2xl font-bold text-ajax-black dark:text-ajax-white mb-2">
          Pagina nao encontrada
        </h2>
        <p className="text-ajax-black/55 dark:text-ajax-white/55 mb-6">
          A pagina que voce esta procurando nao existe ou foi removida.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-ajax-purple hover:bg-ajax-purple/90 text-white font-semibold uppercase tracking-wider transition-colors"
        >
          Voltar para o inicio
        </Link>
      </div>
    </div>
  );
}
