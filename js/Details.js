import { Ui } from "./ui.js";

export class Details {
    constructor() {
        this.ui = new Ui();

        const btnClose = document.getElementById("btnClose");
        if (btnClose) {
            btnClose.addEventListener('click', () => {
                document.querySelector('.game')?.classList.remove('d-none');
                document.querySelector('.details')?.classList.add('d-none');
                document.querySelectorAll('.showcard').forEach(el => el.classList.remove('d-none'));
            });
        }
    }

    getidGames(idgame) {
        this.details(idgame);
    }

    async details(idgame) {
        const loading = document.querySelector('.loading');
        loading?.classList.remove('d-none');

        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '0dc224540fmshf053ca01dd7cdecp1b82d6jsn4c51a4d51ef3',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };

        try {
            const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${idgame}`, options);
            const data = await response.json();
            this.ui.displayDetailsData(data);
        } catch (error) {
            console.error('حدث خطأ أثناء جلب تفاصيل اللعبة:', error);
        } finally {
            loading?.classList.add('d-none');
        }
    }
}
