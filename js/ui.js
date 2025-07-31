export class Ui {
    displayData(data) {
        let gameBox = "";
        for (let i = 0; i < data.length; i++) {
            gameBox += `
            <div class="col-md-3">
                <div class="card bg-transparent" id="${data[i].id}">
                    <div class="card-body">
                        <div class="box-img p-1">
                            <img class="card-img-top position-relative w-100" src="${data[i].thumbnail}" />
                        </div>
                        <div class="p-2">
                            <div class="hstack justify-content-between">
                                <h3 class="h6 small text-white">${data[i].title}</h3>
                                <span class="badge text-bg-primary py-2 px-4">Free</span>
                            </div>
                            <p class="card-text small text-white text-center opacity-50">
                                ${data[i].short_description.split(" ").slice(0, 5).join(" ")}
                            </p>
                        </div>
                    </div>
                    <footer class="card-footer d-flex justify-content-between">
                        <span class="badge text-white">${data[i].genre}</span>
                        <span class="badge text-white">${data[i].platform}</span>
                    </footer>
                </div>
            </div>`;
        }
        document.getElementById("demo").innerHTML = gameBox;
    }

    displayDetailsData(data) {
        const content = `
        <div class="col-md-4">
            <img src="${data.thumbnail}" class="w-100" alt="image details">
        </div>
        <div class="col-md-8">
            <h3>Title: ${data.title}</h3>
            <p>Category: <span class="badge text-bg-info">${data.genre}</span></p>
            <p>Platform: <span class="badge text-bg-info">${data.platform}</span></p>
            <p>Status: <span class="badge text-bg-info">${data.status}</span></p>
            <p class="small">${data.description}</p>
            <a class="btn btn-outline-warning" target="_blank" href="${data.game_url}">Show Game</a>
        </div>`;

        document.getElementById('detailsContent').innerHTML = content;
    }
}
