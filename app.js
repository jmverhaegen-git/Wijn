let grapes = [];

// =========================
// INITIAL LOAD
// =========================
async function loadGrapes() {
  try {
    const { data, error } = await supabase
      .from("grapes")
      .select("*")
      .order("name");

    if (error) throw error;
    grapes = data || [];
    render();
  } catch (err) {
    console.error("Fout bij laden:", err.message);
  }
}

// =========================
// ACTIES (TOEVOEGEN / EDIT / DELETE)
// =========================
async function addGrapes() {
  const inputEl = document.getElementById("grapeInput");
  const input = inputEl.value;
  if (!input) return;

  const newNames = input.split(",").map(g => g.trim()).filter(g => g !== "");

  for (let name of newNames) {
    const exists = grapes.some(x => x.name.toLowerCase() === name.toLowerCase());
    if (exists) continue;

    await supabase.from("grapes").insert({ name: name });
  }

  inputEl.value = "";
  loadGrapes();
}

async function editGrape(id, oldName) {
  const newName = prompt("Nieuwe naam:", oldName);
  if (!newName || newName.trim() === oldName) return;

  const { error } = await supabase.from("grapes").update({ name: newName.trim() }).eq("id", id);
  if (error) alert(error.message);
  loadGrapes();
}

async function deleteGrape(id) {
  if (!confirm("Verwijderen?")) return;
  await supabase.from("grapes").delete().eq("id", id);
  loadGrapes();
}

// =========================
// RENDER UI
// =========================
function render() {
  const list = document.getElementById("grapeList");
  const dropdown = document.getElementById("grapeDropdown");
  
  list.innerHTML = "";
  dropdown.innerHTML = "";

  grapes.forEach(g => {
    // Dropdown vullen
    const option = document.createElement("option");
    option.value = g.id;
    option.textContent = g.name;
    dropdown.appendChild(option);

    // Lijst vullen
    const li = document.createElement("li");
    li.innerHTML = `<span>${g.name}</span> 
      <div>
        <button onclick="editGrape('${g.id}', '${g.name}')">✏️</button>
        <button onclick="deleteGrape('${g.id}')">🗑️</button>
      </div>`;
    list.appendChild(li);
  });
}

// Start de boel
window.onload = loadGrapes;