//Funcion principal draw()
function draw(){
    //Definicion del objeto canvas en js
    const canvas = document.getElementById("canvas");
    if (canvas.getContext){
        const ctx = canvas.getContext("2d");

        //------------------------------------
        //Rectángulos
        ctx.fillStyle = "green";
        ctx.fillRect(20, 20, 100, 100);

        ctx.fillRect(150, 20, 100, 100);
        ctx.clearRect(170, 40, 60, 60);
        ctx.strokeRect(175, 45, 50, 50);

        //------------------------------------
        //Triángulo
        ctx.beginPath();
        ctx.moveTo(300, 50);
        ctx.lineTo(350, 100);
        ctx.lineTo(350, 0);
        ctx.fill();

        //------------------------------------
        //Happy face
        ctx.beginPath();
        ctx.arc(500, 80, 50, 0, Math.PI * 2, true); 
        ctx.moveTo(535, 80);
        ctx.arc(500, 80, 35, 0, Math.PI, false); 
        ctx.moveTo(490, 65);
        ctx.arc(485, 65, 5, 0, Math.PI * 2, true); 
        ctx.moveTo(515, 65);
        ctx.arc(510, 65, 5, 0, Math.PI * 2, true); 
        ctx.stroke();

        //------------------------------------
        //Líneas y triángulos
        ctx.beginPath();
        ctx.moveTo(50, 200);
        ctx.lineTo(130, 200);
        ctx.lineTo(50, 280);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(200, 280);
        ctx.lineTo(200, 200);
        ctx.lineTo(120, 280);
        ctx.closePath();
        ctx.stroke();

        //------------------------------------
        //Arcos
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 3; j++) {
                ctx.beginPath();
                const x = 350 + j * 50; 
                const y = 200 + i * 50; 
                const radius = 20; 
                const startAngle = 0; 
                const endAngle = Math.PI + (Math.PI * j) / 2; 
                const counterclockwise = i % 2 !== 0; 

                ctx.arc(x, y, radius, startAngle, endAngle, counterclockwise);

                if (i > 1) {
                    ctx.fill();
                } else {
                    ctx.stroke();
                }
            }
        }

        //------------------------------------
        //Curvas Bézier
        ctx.beginPath();
        ctx.moveTo(100, 350);
        ctx.quadraticCurveTo(50, 350, 50, 390);
        ctx.quadraticCurveTo(50, 430, 80, 430);
        ctx.quadraticCurveTo(80, 450, 60, 455);
        ctx.quadraticCurveTo(90, 450, 95, 430);
        ctx.quadraticCurveTo(160, 430, 160, 390);
        ctx.quadraticCurveTo(160, 350, 100, 350);
        ctx.stroke();

        //------------------------------------
        //Combinaciones de figuras
        roundedRect(ctx, 300, 350, 150, 150, 15);
        roundedRect(ctx, 310, 360, 150, 150, 9);
        roundedRect(ctx, 340, 400, 49, 33, 10);
        roundedRect(ctx, 340, 460, 49, 16, 6);
        roundedRect(ctx, 420, 400, 49, 33, 10);
        roundedRect(ctx, 420, 460, 25, 49, 10);

        ctx.beginPath();
        ctx.arc(325, 375, 13, Math.PI / 7, -Math.PI / 7, false);
        ctx.lineTo(319, 375);
        ctx.fill();

        for (let i = 0; i < 8; i++) {
            ctx.fillRect(340 + i * 16, 370, 4, 4);
        }

        for (i = 0; i < 6; i++) {
             ctx.fillRect(405, 390 + i * 16, 4, 4);
        }

        for (i = 0; i < 8; i++) {
            ctx.fillRect(340 + i * 16, 435, 4, 4);
        }

        ctx.beginPath();
        ctx.moveTo(375, 450);
        ctx.lineTo(375, 440);
        ctx.bezierCurveTo(375, 430, 385, 420, 395, 420);
        ctx.bezierCurveTo(405, 420, 415, 430, 415, 440);
        ctx.lineTo(415, 450);
        ctx.lineTo(410, 445);
        ctx.lineTo(405, 450);
        ctx.lineTo(400, 445);
        ctx.lineTo(395, 450);
        ctx.lineTo(390, 445);
        ctx.lineTo(385, 450);
        ctx.lineTo(375, 450);
        ctx.fill();

        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.moveTo(390, 425);
        ctx.bezierCurveTo(387, 425, 386, 428, 386, 430);
        ctx.bezierCurveTo(386, 433, 387, 436, 390, 436);
        ctx.bezierCurveTo(393, 436, 394, 433, 394, 430);
        ctx.bezierCurveTo(394, 428, 393, 425, 390, 425);
        ctx.moveTo(405, 425);
        ctx.bezierCurveTo(402, 425, 401, 428, 401, 430);
        ctx.bezierCurveTo(401, 433, 402, 436, 405, 436);
        ctx.bezierCurveTo(408, 436, 409, 433, 409, 430);
        ctx.bezierCurveTo(409, 428, 408, 425, 405, 425);
        ctx.fill();

        ctx.fillStyle = "black";
        ctx.beginPath();
        ctx.arc(404, 431, 2, 0, Math.PI * 2, true);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(392, 431, 2, 0, Math.PI * 2, true);
        ctx.fill();
    }
}

//Rectángulo con esquinas redondeadas
function roundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x, y + radius);
    ctx.arcTo(x, y + height, x + radius, y + height, radius);
    ctx.arcTo(x + width, y + height, x + width, y + height - radius, radius);
    ctx.arcTo(x + width, y, x + width - radius, y, radius);
    ctx.arcTo(x, y, x, y + radius, radius);
    ctx.stroke();
}
