// How to use.
// Set "modal-open" to the ID of the open button.
// Set "modal-close" to the ID of the close button.
// Set "modal" to the ID of the modal element.(target will be full screen elemet.)

// modal open element
modalOpen = document.getElementById(`modal-open`);
modalClose = document.getElementById(`modal-close`);
modal = document.getElementById(`filter-modal`);
//
filterBtn1 = document.getElementById('filter-btn-1')
filterBtn2 = document.getElementById('filter-btn-2')
filterBtn3 = document.getElementById('filter-btn-3')
filterBtn4 = document.getElementById('filter-btn-4')
filterBtn5 = document.getElementById('filter-btn-5')
filterBtn6 = document.getElementById('filter-btn-6')
filterBtn7 = document.getElementById('filter-btn-7')
//
filterContent1 = document.getElementById('filter-content-1')
filterContent2 = document.getElementById('filter-content-2')
filterContent3 = document.getElementById('filter-content-3')
filterContent4 = document.getElementById('filter-content-4')
filterContent5 = document.getElementById('filter-content-5')
filterContent6 = document.getElementById('filter-content-6')
filterContent7 = document.getElementById('filter-content-7')

if (modalOpen != null) {
  modalOpen.addEventListener("click", () => {
    modal.classList.add("status-open");
    modal.classList.remove("status-close");
  });
}
if (modalClose != null) {
  modalClose.addEventListener("click", () => {
    modal.classList.add("status-close");
    modal.classList.remove("status-open");
  });
}



function toggleMenu() {
   menuClass = "is-menu-active"
   contentClass = "is-content-active"

  if(this.num == 1) {
    filterBtn1.classList.toggle(menuClass)
    filterContent1.classList.toggle(contentClass)
  }
  if(this.num == 2) {
    filterBtn2.classList.toggle(menuClass)
    filterContent2.classList.toggle(contentClass)
  }
  if(this.num == 3) {
    filterBtn3.classList.toggle(menuClass)
    filterContent3.classList.toggle(contentClass)
  }
  if(this.num == 4) {
    filterBtn4.classList.toggle(menuClass)
    filterContent4.classList.toggle(contentClass)
  }
  if(this.num == 5) {
    filterBtn5.classList.toggle(menuClass)
    filterContent5.classList.toggle(contentClass)
  }
  if(this.num == 6) {
    filterBtn6.classList.toggle(menuClass)
    filterContent6.classList.toggle(contentClass)
  }
  if(this.num == 7) {
    filterBtn7.classList.toggle(menuClass)
    filterContent7.classList.toggle(contentClass)
  }
}

if(filterBtn1 != null) {
  filterBtn1.addEventListener("click", {num: 1, handleEvent: toggleMenu})
}
if(filterBtn2 != null) {
  filterBtn2.addEventListener("click", {num: 2, handleEvent: toggleMenu})
}
if(filterBtn3 != null) {
  filterBtn3.addEventListener("click", {num: 3, handleEvent: toggleMenu})
}
if(filterBtn4 != null) {
  filterBtn4.addEventListener("click", {num: 4, handleEvent: toggleMenu})
}
if(filterBtn5 != null) {
  filterBtn5.addEventListener("click", {num: 5, handleEvent: toggleMenu})
}
if(filterBtn6 != null) {
  filterBtn6.addEventListener("click", {num: 6, handleEvent: toggleMenu})
}
if(filterBtn7 != null) {
  filterBtn7.addEventListener("click", {num: 7, handleEvent: toggleMenu})
}
