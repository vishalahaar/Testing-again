function showUpload() {
  document.getElementById("uploadPage").style.display = "block";
  document.getElementById("filesPage").style.display = "none";
}

function showFiles() {
  document.getElementById("uploadPage").style.display = "none";
  document.getElementById("filesPage").style.display = "block";
  renderFiles();
}

function saveData() {
  const data = {
    party: document.getElementById("party").value,
    dispatch: document.getElementById("dispatch").value,
    receive: document.getElementById("receive").value,
    vehicle: document.getElementById("vehicle").value,
    bill: document.getElementById("bill").value,
    file: document.getElementById("file").files[0]?.name
  };

  let files = JSON.parse(localStorage.getItem("files") || "[]");
  files.push(data);
  localStorage.setItem("files", JSON.stringify(files));

  alert("Saved!");
}

function renderFiles() {
  let files = JSON.parse(localStorage.getItem("files") || "[]");

  const search = document.getElementById("search").value.toLowerCase();
  const date = document.getElementById("dateFilter").value;

  const list = document.getElementById("fileList");
  list.innerHTML = "";

  files
    .filter(f =>
      (!search || f.party.toLowerCase().includes(search)) &&
      (!date || f.receive === date)
    )
    .forEach(f => {
      list.innerHTML += `
        <div class="fileCard">
          <b>${f.file}</b><br/>
          ${f.party} | ${f.vehicle}<br/>
          Recv: ${f.receive} | Disp: ${f.dispatch}
        </div>
      `;
    });
}
