const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    isActive: true
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    isActive: false
  },
  {
    id: 3,
    name: "Michael Lee",
    email: "michael@example.com",
    isActive: true
  }
];
 let tableBody = document.querySelector(".tbody")
// users.forEach((user) => {
//     let tr = document.createElement("tr")
//     tableBody.appendChild(tr)
//     let tdId = document.createElement("td")
//     let tdName = document.createElement("td")
//     let tdEmail = document.createElement("td")
//     let tdisActive = document.createElement("td")
//     tdId.textContent = user.id
//     tdName.textContent = user.name
//     tdEmail.textContent = user.email
//     tdisActive.textContent = user.isActive
//     tr.appendChild(tdId)
//     tr.appendChild(tdName)
//     tr.appendChild(tdEmail)
//     tr.appendChild(tdisActive)

    
// }

// )
users.forEach(user => {

    let row = `<tr>
    <td>${user.id}</td>
    <td>${user.name}</td>
    <td>${user.email}</td>
    <td>${user.isActive}</td>
    </tr>`
tableBody.innerHTML += row
})