import { Ui } from './ui.js';
import { Details } from './Details.js';

export class Api {
    constructor() {
        this.ui = new Ui();
        this.getGames("mmorpg");

        document.querySelectorAll('.menu a').forEach((link) => {
            link.addEventListener('click', (e) => {
                this.getGames(e.target.dataset.category);
            });
        });
    }

    getGames(category) {
        this.getApi(category);
    }

    async getApi(category) {
        const loading = document.querySelector('.loading');
        loading.classList.remove('d-none');

        const options = {
            method: 'GET',
            headers: {
                'x-rapidapi-key': '0dc224540fmshf053ca01dd7cdecp1b82d6jsn4c51a4d51ef3',
                'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
            }
        };

        try {
            const response = await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`, options);
            const data = await response.json();
            this.ui.displayData(data);
            this.startdetails(); 
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            loading.classList.add('d-none');
        }
    }

    startdetails() {
        document.querySelectorAll('.card').forEach((item) => {
            item.addEventListener("click", () => {
                const id = item.id;
                this.showDetails(id);
            });
        });
    }

    showDetails(idgame) {
        const details = new Details();
        details.getidGames(idgame); 
        document.querySelector('.game')?.classList.add('d-none');
        document.querySelector('.details')?.classList.remove('d-none');
         document.querySelectorAll('.showcard').forEach(el => el.classList.add('d-none'));
    }
}

const apiInstance = new Api();
