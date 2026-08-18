const searchButtonElement =
  document.querySelector('[data-js-search-button]')
const searchPanelElement =
  document.querySelector('[data-js-search-panel]')

const dropDownMenuElement =
  document.querySelector('[data-js-dropdown-menu]')
const menuButtonElement =
  document.querySelector('.menu-button')

searchButtonElement.addEventListener('click', () => {
  const isOpen = searchPanelElement.classList.toggle('is-active')

  dropDownMenuElement.classList.remove('is-active')
})

menuButtonElement.addEventListener('click', () => {
  const isOpen = dropDownMenuElement.classList.toggle('is-active')

  searchPanelElement.classList.remove('is-active')

})

const menuLinks = document.querySelectorAll('a')

menuLinks.forEach((link) => {
  link.addEventListener('click', () => {
    dropDownMenuElement.classList.remove('is-active')
  })
})


document.addEventListener('click', (event) => {
  const isClickInsideMenu = event.target.closest('.dropdown-menu')
  const isClickOnButton = event.target.closest('.menu-button')

  if (!isClickInsideMenu && !isClickOnButton) {
    dropDownMenuElement.classList.remove('is-active')
  }

  const isClickInsideInput = event.target.closest('.search-input')
  const isClickOnButtonInput = event.target.closest('.search-button')

  if(!isClickInsideInput && !isClickOnButtonInput) {
    searchPanelElement.classList.remove('is-active')
  }
})

const heartButtonElements =
  document.querySelectorAll('[data-js-heart-button]')

heartButtonElements.forEach((button) => {
  const image = button.querySelector('.popular-card-action-img')

  button.addEventListener('click', () => {
    const isActive = button.classList.toggle('is-active')

    image.src = isActive
      ? './icons/heart-icon-active.png'
      : './icons/heart-icon.png'
  })
})

const tabsButtonElements =
  document.querySelectorAll('.furniture-tab')

tabsButtonElements.forEach((tab) => {
  tab.addEventListener('click', () => {

    tabsButtonElements.forEach((item) => {
      item.classList.remove('is-active')
    })
    tab.classList.add('is-active')
  })
})









