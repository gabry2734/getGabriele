---
title: "Supabase e Flutter: proteggere i dati con Row Level Security"
date: "2026-11-29"
description: "Guida pratica alla Row Level Security di Supabase usata da un'app Flutter: perché serve, come scrivere le policy e gli errori più comuni."
---

Quando un'app Flutter parla direttamente con Supabase, la chiave `anon` finisce dentro l'app. Chiunque può estrarla. Quello che protegge i tuoi dati non è nascondere la chiave, ma la **Row Level Security** (RLS) di Postgres. In questa guida vediamo come usarla.

## Il problema

Supabase espone il database tramite API. Se una tabella non ha RLS attiva, chi ha la chiave `anon` può leggere e scrivere tutte le righe. Per un'app con gruppi, profili e classifiche questo significa che un utente potrebbe leggere i dati di tutti.

## Passo 1: attivare la RLS

Per ogni tabella nello schema pubblico:

```sql
alter table public.profiles enable row level security;
```

Con la RLS attiva e nessuna policy, nessuno può leggere né scrivere. È il comportamento sicuro di partenza.

## Passo 2: scrivere le policy

Esempio: ogni utente vede e modifica solo il proprio profilo.

```sql
create policy "Utente legge il proprio profilo"
on public.profiles for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "Utente modifica il proprio profilo"
on public.profiles for update
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );
```

Due dettagli utili:

- `using` filtra le righe che puoi vedere o modificare.
- `with check` controlla i valori che stai scrivendo. Per `insert` e `update` serve quasi sempre.
- Scrivere `(select auth.uid())` invece di `auth.uid()` aiuta Postgres a calcolare il valore una volta sola, come consigliato dalla documentazione di Supabase.

## Passo 3: usarla da Flutter

Dopo il login, il client invia il token dell'utente e la RLS lo riconosce da sola.

```dart
final supabase = Supabase.instance.client;

final profile = await supabase
    .from('profiles')
    .select()
    .eq('user_id', supabase.auth.currentUser!.id)
    .single();
```

Il filtro `eq` qui serve a prendere una riga sola. La sicurezza non dipende da lui: anche senza il filtro, la policy limiterebbe i risultati alle righe dell'utente.

## Errori comuni

1. **Dimenticare la RLS su una tabella nuova.** Controlla le tabelle nel pannello di Supabase.
2. **Mettere la `service_role` key nell'app.** Salta ogni policy. Deve restare solo sul server.
3. **Policy senza `to authenticated`.** Può rendere la regola valida anche per utenti non loggati.
4. **Non testare con due utenti.** Accedi con due account e controlla che ognuno veda solo i suoi dati.

## Conclusione

La RLS sposta la sicurezza dal codice dell'app al database. Il codice Flutter resta semplice e i dati restano protetti anche se qualcuno usa la chiave fuori dall'app. Per un progetto come Scambio PA, dove più utenti condividono gruppi e classifiche, è il primo controllo da fare prima di pubblicare.

Vuoi sapere come si presentano i miei progetti? Leggi [il mio percorso](/it/blog/il-mio-percorso/).
