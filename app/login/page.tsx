import Header from "../components/Header";
import styles from "./login.module.css";

export default function LoginPage() {
  return (
    <div className={styles.pageContainer}>
      <Header />
      <main className={styles.main}>
        <div className={styles.card}>
          <div>
            <h2 className={styles.title}>
              Faça login na sua conta
            </h2>
          </div>
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className={`${styles.input} ${styles.inputTop}`}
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
                Entrar
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
