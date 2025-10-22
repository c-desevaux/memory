"use-strict"

    let imgTab = [];
    let boolTab = [];
    let secondes;
    let round;
    let pair;
    let curentShown;
    let chrono = document.getElementById("timer");
    const pathDos = "images/dos.jpg";   //Donne le chemin de la carte retournée

    let start_btn = document.getElementById("start"); //Set up le bouton Démarer pour qu'il initialise la partie
    start_btn.addEventListener("click", init);
    
    init();


//--------------------------------------------LES FONCTIONS----------------------------------------


    //Fonction d'initialisation
/**
 * Aucun parametre, initialise toutes les valeurs de début de partie et creer elements HTML des cartes
 */
    function init(){
        secondes = 0;
        round = 0;
        pair = 0;
        curentShown = 0;
        imgTab.length = 0;
        chrono.textContent="";
            //Faire un tableau dans lequel on va atribuer les images du memory
        for(i=1 ; i<7 ; i++){
            imgTab.push("images/"+i+".jpg");
            imgTab.push("images/"+i+".jpg");
        }
        
        //On mélange le tableau
            imgTab.sort(() => Math.random()-0.5);


        //On supprime l'ancien board
        let board = document.getElementById("board");
        board.innerHTML = "";

        //On initialise et affiche toutes les cartes
        for(i=0 ; i<12 ; i++){
            //Faire un tableau de boolean qui donne l'état des images (decouvertes ou non)
            boolTab[i]=false;
            let image = document.createElement("img");
            image.alt = imgTab[i];
            image.src = "images/dos.jpg"
            image.id = i;
            image.addEventListener("click", (event) => show(event.target.id));
            
            //Afficher la tableau d'image btn cachés
            board.appendChild(image);
        }
    }

    //Fonction qui va process le déroulé du retournement d'un carte
/**
 * 
 * @param {int} imgId //Le numéro de l'image attribué lors de sa création (entre 0 et 11)
 */
    function  show(imgId){
        round++;                                    //On incrémente un tour
        if(checkProgress()!=2){
            let image = document.getElementById(imgId); 
            image.src=image.alt;                        //On actualise la source de l'image qui se trouvait dans l'alt
            boolTab[imgId]=true;
        }
        checkTime();                                //On regarde si on doit lancer le timer
        
    }


    //Fonction qui démarre le time quand 2 images sont dévoilés et va chaque seconde verifier les pairs et la condition de victoire
    function checkTime(){
            
            if(round===1){                        //Si deux cartes sont découvertes on lance le chrono
                const timer = setInterval(() => {
                secondes++;
                chrono.textContent=pair+" pairs en "+secondes+" s";
                check();                        //A chaque seconde on verifie les pairs
                let fin = epilogue();           //A chaque seocnde on vérifie s'il y a une fin de partie
                if(fin){                        //Si oui on arretle timer
                    clearInterval(timer);
                }
                }, 1000);
            }
        
        

    }


    //Cette fonction va vérifier les paires du mémory
    function check(){

        let comparator =[];         //Tableau qui va stocker les deux cartes a comparer
        
        for(i=0 ; i<boolTab.length ; i++){
            if(boolTab[i]===true){
                comparator.push(i);             //On parcours le tableau de bollean et on met les 2 cartes retournés dans le comparateur
            }
        }
        let img1=document.getElementById(comparator[0]);
        let img2=document.getElementById(comparator[1]);
        if(img1.alt===img2.alt){                //Si les deux images sont identiques on se désabonne
            img1.removeEventListener("click", (event) => show(event.target.id));
            img1.className = "disabled";
            img2.removeEventListener("click", (event) => show(event.target.id));
            img2.className = "disabled";
            pair++;
        }else{                                  //Si les deux images ne sont pas identique on les retourne et on remet les boolean correspondant a false
            img1.src = pathDos;
            img2.src = pathDos;
            
        }
        boolTab[comparator[0]]=false;           //On remet les boolean a false 
        boolTab[comparator[1]]=false;
    }

    function checkProgress(){
        curentShown = 0;
        for(i=0 ; i<boolTab.length ; i++){
            if(boolTab[i]===true){
                curentShown++;            //On parcours le tableau de bollean on compte les cartes dévoilés
            }
        }
        return curentShown;
    }

    //Epilogue en fin de partie quand toutes les cartes sont découvrtes
    function epilogue(){
        if(pair===6){           //Si on a 6 pairs on affiche le text de succes et revoie un "true"

            chrono.textContent="Vous avez gagné en "+secondes+" secondes";
            return true;
        }
    }







