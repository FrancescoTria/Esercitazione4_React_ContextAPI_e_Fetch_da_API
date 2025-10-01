# Corso React – Giorno 8

## Esercizi su Context API + Fetch da API

### Esercizio 1 – UserContext con value

• Crea un UserContext con `value { user, login, logout }`.
• Lo stato iniziale è `{ user: null }`.
• Implementa `login(name)` che imposta `{ name, loggedIn: true }` e `logout()` che rimette user a `null`.
• Mostra in Navbar il messaggio `'Ciao, <name>'` se loggato, altrimenti un bottone `'Accedi'`.

### Esercizio 2 – ProtectedRoute con Context

• Crea un componente <PrivateRoute> che legge da UserContext.
• Se l'utente NON è loggato → `<Navigate to='/login'/>.`
• Proteggi la pagina `/profile` usando `<PrivateRoute><Profile/></PrivateRoute>`.

### Esercizio 3 – ThemeContext (dark/light) con persistenza

• Crea un `ThemeContext` con `{ theme, toggleTheme }`.
• Salva il tema scelto in `localStorage` e ricaricalo al mount.
• Aggiungi una classe CSS al body per applicare il tema.
• Inserisci un toggle nella Navbar.

### Esercizio 4 – ProductsContext con fetch

• Crea un ProductsContext che al mount fa fetch a https://fakestoreapi.com/products .
• Gestisci `{ products, loading, error }`.
• Mostra uno spinner se loading, un messaggio se error, la lista se ok.

### Esercizio 5 – Consumo del ProductsContext con lista + filtro

• Crea una pagina `/merch` che consuma `ProductsContext`.
• Aggiungi un input di ricerca `(titolo)` e un filtro per categoria `(select)`.
• Mostra i prodotti filtrati con `.map()` e `key = id`.
