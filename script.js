let inventory = [
    {
        "name": "Sword",
        "power": 10
    },
    {
        "name": "Shield",
        "power": 5
    },
    {
        "name": "Power Glove",
        "power": 8
    },
]

let test = [
    {age: 15, name: "Tyler", nickname: "Idiot"}
]

function displayInventory(){
    $("#inventory").empty()

    inventory.forEach(function(item){
        $("#inventory").append(`
            <div class="item">
                <strong>${item.name}</strong> - Power: ${item.power}
            </div>`)
    })
}

$("#addItem").click(function(){
    let name = $("#name").val()
    let power = $("#power").val()

    let newItem = {
        "name": name,
        "power": parseInt(power)
    }

    inventory.push(newItem)
    saveInventory()
    displayInventory()
})

function saveInventory(){
    localStorage.setItem("inventory", JSON.stringify(inventory))
}

$("#reset").click(function(){
    localStorage.removeItem("inventory")
    // TRYING TO SOLVE
    loadInventory()
    displayInventory()
})

function loadInventory(){
    let data = localStorage.getItem("inventory")

    if(data){
        inventory = JSON.parse(data)
    }
}

loadInventory()
displayInventory()