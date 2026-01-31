'use strict'

function preview ({target}) {
    document.getElementById('preview-image')
        .src = URL.createObjectURL(target.files[0])

}

document.getElementById('preview-input')
        .addEventListener('change', preview)

document.getElementById("saveBtn").addEventListener("click", () => {
  const fileInput = document.getElementById("imageUpload");
  if (fileInput.files.length > 0) {
    const file = fileInput.files[0];
    // Aqui você pode implementar o envio para o servidor ou salvar localmente
    console.log("Imagem pronta para salvar:", file.name);
  } else {
    alert("Nenhuma imagem carregada.");
  }
});
