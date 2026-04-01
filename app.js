let grapes = []

// =========================
// INITIAL LOAD
// =========================

async function loadGrapes() {

  const { data, error } =
    await supabase
      .from("grapes")
      .select("*")
      .order("name")

  if (error) {
    alert(error.message)
    return
  }

  grapes = data

  render()

}

// =========================
// ADD GRAPES
// =========================

async function addGrapes() {

  let input =
    document
      .getElementById("grapeInput")
      .value

  if (!input) return

  let newGrapes =
    input
      .split(",")
      .map(g => g.trim())
      .filter(g => g !== "")

  for (let g of newGrapes) {

    const exists =
      grapes.some(
        x =>
          x.name.toLowerCase()
          === g.toLowerCase()
      )

    if (exists) continue

    const { error } =
      await supabase
        .from("grapes")
        .insert({ name: g })

    if (error) {
      console.log(error.message)
    }

  }

  document
    .getElementById("grapeInput")
    .value = ""

  loadGrapes()

}

// =========================
// EDIT
// =========================

async function editGrape(id, oldName) {

  let newName =
    prompt(
      "Nieuwe naam:",
      oldName
    )

  if (!newName) return

  newName = newName.trim()

  const exists =
    grapes.some(
      g =>
        g.name.toLowerCase()
        === newName.toLowerCase()
        && g.id !== id
    )

  if (exists) {
    alert("Druif bestaat al")
    return
  }

  const { error } =
    await supabase
      .from("grapes")
      .update({ name: newName })
      .eq("id", id)

  if (error) {
    alert(error.message)
  }

  loadGrapes()

}

// =========================
// DELETE
// =========================

async function deleteGrape(id) {

  if (!confirm("Verwijderen?"))
    return

  const { error } =
    await supabase
      .from("grapes")
      .delete()
      .eq("id", id)

  if (error) {
    alert(error.message)
  }

  loadGrapes()

}

// =========================
// RENDER UI
// =========================

function render() {

  let list =
    document.getElementById("grapeList")

  let dropdown =
    document.getElementById("grapeDropdown")

  list.innerHTML = ""
  dropdown.innerHTML = ""

  grapes
    .sort((a,b)=>
      a.name.localeCompare(b.name)
    )
    .forEach(g => {

      // DROPDOWN

      let option =
        document.createElement("option")

      option.value = g.id
      option.textContent = g.name

      dropdown.appendChild(option)

      // LIJST

      let li =
        document.createElement("li")

      li.textContent = g.name

      // EDIT

      let editBtn =
        document.createElement("button")

      editBtn.textContent = "✏️"

      editBtn.onclick =
        () =>
          editGrape(
            g.id,
            g.name
          )

      li.appendChild(editBtn)

      // DELETE

      let delBtn =
        document.createElement("button")

      delBtn.textContent = "🗑️"

      delBtn.onclick =
        () =>
          deleteGrape(g.id)

      li.appendChild(delBtn)

      list.appendChild(li)

    })

}

// =========================
// START
// =========================

window.onload =
  () =>
    loadGrapes()