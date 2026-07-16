function getHello() {
    fetch("/gethello")
        .then(response => response.text())
        .then(data => {
            document.getElementById("result").innerHTML = data;
        });
}