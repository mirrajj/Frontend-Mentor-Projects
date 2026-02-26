import './style.css'

const form = document.querySelector('form')
const email = form.querySelector('#email')
const fileInput = form.querySelector('input[type = file]')
const name = form.querySelector('#name')
const username = form.querySelector('#username')
const emailError = document.querySelector('.email_error')
const fileError = document.querySelector('.file_error')
const infoName = document.querySelector('.info__name')
const infoUser = document.querySelector('.info__username')
const infoEmail = document.querySelector('.info__email')
const infoDate = document.querySelector('.info__date')
const infoImg = document.querySelector('.info__avatar')
const ticket  = document.querySelector('.ticket')
const state = document.querySelector('.form-state')
const preview = document.querySelector('.preview')
const label = document.querySelector('.avatar')
const btns = document.querySelector('.btn-container')
const delBtn = btns.querySelector('.img_delete')

let fullName
let userName
let date = new Date(Date.now()).toLocaleString()

function showPreview () {
    preview.src = URL.createObjectURL(fileInput.files[0])
    btns.classList.remove('hidden')  
}

function removeImage() {
    fileInput.value =  ""
    preview.src =  "/assets/images/icon-upload.svg"
    btns.classList.add('hidden')
}


function handleSubmit (e) {
    e.preventDefault()
    fullName = name.value
    userName = username.value

    validateData(email.value)
    validateFile(fileInput.files[0])
    
    if (validateData(email.value) && validateFile(fileInput.files[0])){
        state.classList.add('hidden')
        infoDate.innerText = date
        infoName.innerText = fullName
        infoUser.innerText = userName
        infoEmail.innerText = email.value
        infoImg.src = URL.createObjectURL(fileInput.files[0])
        ticket.classList.remove('hidden')
    }
}

function validateData (textToValidate) {
    if(!textToValidate) {
        alert("email cannnot be empty")
        return false
    }
    const emailPattern = /^\S+@\S+\.\S+$/
    console.log(emailPattern.test(textToValidate))
    if (emailPattern.test(textToValidate) === false){
        emailError.classList.remove('hidden')
        email.style.outline = '2px solid hsl(7, 71%, 60%)'
        email.style.outlineOffset = '3px'
        return false
    }else{
        emailError.classList.add('hidden')
        email.style.outline = ''
        email.style.outlineOffset = ''
        return true
}
}
function validateFile (file) {
    console.log(file)
    if(!file) {
        alert("please upload a valid image file of size no bigger than 5MB")
        return false
    }
    if(file.size < 5000000) {
        fileError.classList.add('hidden')
        return true
    }else{
        fileError.classList.remove('hidden')
        return false
    }
}

delBtn.addEventListener('click',removeImage)
fileInput.addEventListener('change',showPreview)
form.addEventListener('submit',handleSubmit)

