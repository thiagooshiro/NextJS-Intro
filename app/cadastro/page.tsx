import Header from "../components/Header";
import styles from "./cadastro.module.css";

export default function CadastroPage() {
  return (
    <div className={styles.pageContainer}>
      <Header />
      <main className={styles.main}>
        <div className={styles.card}>
          <div>
            <h2 className={styles.title}>
              Crie sua conta
            </h2>
          </div>
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <div>
                <label htmlFor="nome" className="sr-only">
                  Nome Completo
                </label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  required
                  className={`${styles.input} ${styles.inputTop}`}
                  placeholder="Nome Completo"
                />
              </div>
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className={styles.input}
                  placeholder="Endereço de e-mail"
                />
              </div>
              <div>
                <label htmlFor="senha" className="sr-only">
                  Senha
                </label>
                <input
                  id="senha"
                  name="senha"
                  type="password"
                  required
                  className={`${styles.input} ${styles.inputBottom}`}
                  placeholder="Senha"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className={styles.button}
              >
                Cadastrar
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
