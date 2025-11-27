const modalText = document.getElementById("modal-text");
const removeModalButton = document.getElementById("modal-button");
const modal = document.getElementById("modal");

const showModal = (text) => {
  modal.style.display = "flex";
  modalText.innerText = text;
};

const removeModal = () => {
  modal.style.display = "none";
};

removeModalButton.addEventListener("click", removeModal);

export { showModal };
