const input = document.querySelector("#input")
const btn = document.querySelector("#btn-submit");
const list = document.querySelector("#list")
const form = document.querySelector("form")

form.addEventListener("submit", (e) => {
e.preventDefault()
  if(input.value === "") return;
 const value = input.value;
 
 const li = document.createElement("li")
 li.textContent = value
 

 const checkbox = document.createElement("input")
 checkbox.type = "checkbox"

//  const button = document.createElement("button")
// button.textContent = delete

 list.appendChild(checkbox)
 list.appendChild(li)
//  list.append(button)


 console.log(run)
 input.value =""
})