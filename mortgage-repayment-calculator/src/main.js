import './style.css'

const amount = document.querySelector('.input-amount')
const rate = document.querySelector('.input-rate')
const term = document.querySelector('.input-term')
const form = document.querySelector('.form')

const errorSpan = document.querySelectorAll('span')
const radioInput = document.querySelectorAll('input[name=mortgage-type]')
const errorStates = document.querySelectorAll('.error-state')
const footer = document.querySelector('.footer')

let mortgageType


function validateInput (){
  if(amount.value === "" ){
    errorStates.forEach(state => {
      state.classList.contains('amount-err') ? state.classList.remove('hidden') : null

    })
    errorSpan.forEach(span => {
      if(span.classList.contains('amount')) {
        span.classList.add('error')
      }
    })
    amount.classList.add('error')
  }
  if(rate.value === "" ){
    errorStates.forEach(state => {
      state.classList.contains('term-err') ? state.classList.remove('hidden') : null
    })
       errorSpan.forEach(span => {
      if(span.classList.contains('rate')) {
        span.classList.add('error')
      }
    })
    rate.classList.add('error')
  }
  if(term.value === "" ){
    errorStates.forEach(state => {
      state.classList.contains('rate-err') ? state.classList.remove('hidden') : null
    })
     errorSpan.forEach(span => {
      if(span.classList.contains('term')) {
        span.classList.add('error')
      }
    })
    term.classList.add('error')
  }

  let val1 = []
  
  radioInput.forEach(radio => {
    // console.log(radio.checked)
    
     val1.push(radio.checked)
  })
  // console.log(val1)
  if(!val1.includes(true)){
      errorStates.forEach(state => {
      state.classList.contains('type-err') ? state.classList.remove('hidden') : null
    })
  }
}

function handleSubmit (e){
  e.preventDefault()
  validateInput()
  calcMortgage()
}

function calcMortgage(){
  let P = amount.value
  let i = rate.value
  let n = term.value 
  let mortgage
  mortgageType === "interest" ? mortgage = P * ( i*(1 + i)**n ) / (((1 + i)**n) - 1 ) :  mortgage = P * i
  // const mortgage = P * ( i*(1 + i)**n ) / (((1 + i)**n) - 1 )
  const totalRepayment = mortgage + P
  console.log(mortgage.toFixed(4))

  const html = `
  <div class='results-container flex'>
    <p class="text-input">Your results</p>
    <p class='text-label clr-light'>Your results are shown below based on the information that you provided. To adjust the results, edit the form and click 'calculate repayments' again.</p>
    
    <div class='results'>
    <div>
    <p class='text-label clr-light'>Your monthly repayments</p>
    <p class='clr-lime text-lg'>$${formatNumbers(mortgage.toFixed(4))}</p>
    </div>
    
    <div>
    <p class='text-label clr-light'>Total you'll repay over the term</p>
    <p>$${parseFloat(totalRepayment).toFixed(4)}</p>
    </div>
    </div>

    </div>
  `

  footer.innerHTML = html
}

function removeErrorState(e,arg){
  e.target.classList.remove('error')
       errorSpan.forEach(span => {
      if(span.classList.contains(arg)) {
        span.classList.remove('error')
      }
    })
     errorStates.forEach(state => {
    state.classList.contains(arg+'-err') ? state.classList.add('hidden') : null

    })
}


function formatNumbers(num){
  let stringedNum = num.toString()
  const len = stringedNum.length

  let dotPosition = len - 1
  let decimals

  for(let i = 0; i < len; i++){ 
    if(num[len - ( i+ 1)] === '.'){
      dotPosition = len - (i + 1)
    }
 
  }
  decimals = stringedNum.slice(dotPosition)


  stringedNum = stringedNum.slice(0,dotPosition)

 

    let formattedNumber = []
  for (let i = 0; i <= dotPosition; i++){
    if((i +1) % 3 !== 0 ){
      formattedNumber.unshift(stringedNum[dotPosition - (i+1)])

    }else{
      formattedNumber.unshift(stringedNum[dotPosition - (i+1)])
    if(stringedNum[dotPosition - (i+2)]) formattedNumber.unshift(',')
       
    }
  }
  console.log(formattedNumber.join(''))
return (formattedNumber.join('')+decimals)
}
// calcMortgage()

form.addEventListener('submit',handleSubmit)
amount.addEventListener('focus', (e) => removeErrorState(e,'amount'))
rate.addEventListener('focus', (e) => removeErrorState(e,'rate'))
term.addEventListener('focus', (e) => removeErrorState(e,'term'))
radioInput.forEach(radio => radio.addEventListener('change', (e) => removeErrorState(e,'type')))
radioInput.forEach(radio => radio.addEventListener('change', (e) => {
  mortgageType = e.target.id
  console.log(mortgageType)
}))
