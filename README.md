# 💑 nosso cantinho — guia de instalação

## o que você precisa (tudo gratuito)

- Conta no [Supabase](https://supabase.com) — banco de dados + fotos
- Conta no [Vercel](https://vercel.com) — hospedagem grátis
- Conta no [GitHub](https://github.com) — para subir o código

---

## passo 1 — configurar o Supabase

1. Crie uma conta em [supabase.com](https://supabase.com)
2. Clique em **New Project** e dê um nome (ex: "nosso-cantinho")
3. Aguarde o projeto criar (~1 min)
4. Vá em **SQL Editor** → **New Query**
5. Cole o conteúdo do arquivo `SUPABASE_SETUP.sql` e clique em **Run**
6. Vá em **Project Settings** → **API**
7. Copie a **URL** e a **anon public key**

---

## passo 2 — configurar o app

Abra o arquivo `js/config.js` e substitua:

```js
const SUPABASE_URL = 'https://SEU-PROJETO.supabase.co';  // ← sua URL
const SUPABASE_KEY = 'SUA-ANON-KEY-AQUI';                // ← sua anon key
```

### (opcional) Google Maps para rotas reais

1. Acesse [console.cloud.google.com](https://console.cloud.google.com)
2. Crie um projeto → Ative **Maps JavaScript API** e **Directions API**
3. Crie uma API Key e cole em:

```js
const GOOGLE_MAPS_KEY = 'SUA-GOOGLE-MAPS-KEY-AQUI';
```

> Sem essa key, o app ainda funciona — só não vai mostrar as distâncias calculadas. Os links do Google Maps ainda abrem normalmente.

---

## passo 3 — subir para o Vercel

### opção A — pelo site (mais fácil)

1. Crie conta no [GitHub](https://github.com) se não tiver
2. Crie um repositório novo (público ou privado)
3. Faça upload de todos os arquivos desta pasta
4. Acesse [vercel.com](https://vercel.com) → **New Project** → importe o repositório
5. Clique em **Deploy** — pronto! Vercel gera um link tipo `nosso-cantinho.vercel.app`

### opção B — pelo terminal

```bash
npm install -g vercel
cd couple-app
vercel --prod
```

---

## passo 4 — usar o app

1. Você acessa o link e cria sua conta
2. Na tela de configuração, aparece seu **código de 6 letras**
3. Manda o código para sua namorada
4. Ela cria a conta dela e cola o código de vocês
5. Conectados! Tudo sincroniza em tempo real 💑

### adicionar à tela inicial (vira "app de verdade")

**iPhone:** Safari → botão compartilhar → "Adicionar à Tela de Início"  
**Android:** Chrome → menu (⋮) → "Adicionar à tela inicial"

---

## funcionalidades

- **perfil** — foto, nome, contador ao vivo, frase de amor, localização
- **rolê** — lista de lugares com endereço, tipo e notas
- **agenda** — calendário com rolês planejados (objetivo, encontro, almoço, janta, presentes, comentários)
- **rota** — calcula deslocamentos entre os pontos do rolê via Google Maps
- **tempo real** — tudo sincroniza na hora entre os dois celulares
- **foto de perfil** — upload direto do celular, aparece para os dois

---

## dúvidas frequentes

**A foto aparece nos dois celulares?**  
Sim! Fica salva no Supabase e aparece para os dois em segundos.

**Funciona sem internet?**  
O básico fica em cache, mas para sincronizar precisa de conexão.

**É seguro?**  
Sim. Cada casal só vê os próprios dados. As senhas ficam criptografadas no Supabase.

**Posso mudar o nome do app?**  
Sim! Edite o `manifest.json` e o `<title>` do `index.html`.
