import Confetti from "./Confetti";
import Logo from "./Logo";

// Total de publicações do TabNews, lido do header de paginação da API pública
async function totalDePublicacoes() {
  try {
    const res = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      {
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) return null;
    const total = Number(res.headers.get("x-pagination-total-rows"));
    return total > 0 ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await totalDePublicacoes();

  return (
    <>
      <header>
        <Logo size={32} />
        <span>TabNews</span>
      </header>

      <main>
        <h1>
          Construindo um lugar da internet para aprender sobre tecnologia e
          desenvolvimento agêntico.
        </h1>
        <p className="meta">
          Página em construção
          {total && (
            <>
              {" "}
              · {total.toLocaleString("pt-BR")} publicações no TabNews até agora
            </>
          )}
        </p>
        <p>
          Enquanto isso, leia o que já foi publicado no{" "}
          <a href="https://www.tabnews.com.br">TabNews</a>.
        </p>
      </main>

      <footer>
        <Logo size={26} />
        <span>© {new Date().getFullYear()} TabNews</span>
      </footer>

      <Confetti />
    </>
  );
}
