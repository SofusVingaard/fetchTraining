window.addEventListener('DOMContentLoaded', initApp);


async function initApp(){
    // fetchUsers();
 
    const getUsers = await fetchUsers();

    renderUsers(getUsers);
    console.log(getUsers);

    document.querySelector("#userForm").addEventListener("submit", createUser);

    
    
}


async function createUser(e){
    e.preventDefault();
  
    const form = e.target;
    const user = {
      name: form.name.value,
      email: form.email.value
    };
  
    console.log("Creating user:", user);
  
    const resp = await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    });
  
    if (!resp.ok) {
      console.error("Error in creating user 💀");
      return;
    }
  
    const data = await resp.json();
    console.log("User created:", data);
  
    // addUser(data);
    renderUser(data)
    console.log(data);
    form.reset(); 
    return data;
  }

  function addUser(user) {
    const tbody = document.querySelector("#usersTable tbody");
  
    const tr = document.createElement("tr");
  
    const tdName = document.createElement("td");
    tdName.textContent = user.name;
  
    const tdEmail = document.createElement("td");
    tdEmail.textContent = user.email;
  
  
    tr.appendChild(tdName);
    tr.appendChild(tdEmail);
  
    tbody.appendChild(tr);
  }
  
  

async function fetchUsers(){
  const resp = await fetch("https://jsonplaceholder.typicode.com/users")

  if (!resp.ok){
      console.log("Oopsie mistake was made!! :(");
  }
  return await resp.json();
    
}

function renderUsers(users){
    users.forEach(u => renderUser(u));
  }
  
function renderUser(user){
  const tbody = document.querySelector("#usersTable tbody");

  const tr = document.createElement("tr");

  const tdName = document.createElement("td");
  tdName.textContent = user.name;

  const tdEmail = document.createElement("td");
  tdEmail.textContent = user.email;

  const tdEdit = document.createElement("td");
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit-btn";
  editBtn.id = "editBtn"
  tdEdit.appendChild(editBtn);


  
  const tdDelete = document.createElement("td");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", async () => {
    await fetch(`https://jsonplaceholder.typicode.com/users/${user.id}`, {
    method: "DELETE"
  });
  console.log("Removing user with id: "+user.id);
  tr.remove();
  });
  deleteBtn.className = "delete-btn";
  deleteBtn.id = "deleteBtn"
  tdDelete.appendChild(deleteBtn);



  tr.appendChild(tdName);
  tr.appendChild(tdEmail);
  tr.appendChild(tdEdit);
  tr.appendChild(tdDelete);

  tbody.appendChild(tr);
}


