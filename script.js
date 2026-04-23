const SUPABASE_URL = "https://qhxaoxypvullpcxrxgda.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFoeGFveHlwdnVsbHBjeHJ4Z2RhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwNTY1NDcsImV4cCI6MjA5MTYzMjU0N30.il3TRSvzKumj-MREzV5xbw0BX5qLN_qmLgW5QrfGIUA";
const db = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function loadEntries() {

    const {data, error} = await db
        .from('guestbook')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error(error);
        return;
    }

    let html = "";
    data.forEach(entry => {
        html += `<div class="entry">
                    <strong>${entry.name}:</strong>
                    <p>${entry.message}</p>
                    <div class="time">${new Date(entry.created_at).toLocaleString()}</div>
                 </div>
                 <button class="del-btn" onclick="deleteEntry(${entry.id})">X</button>;
                 `
    });
    document.querySelector('#entries').innerHTML = html;
}

async function deleteEntry(id) {
    const {error} = await db
        .from('guestbook')
        .delete()
        .eq('id', id)

    if(error) {
        alert("error: " + error.message);
        return
    }
    loadEntries();
}

loadEntries();