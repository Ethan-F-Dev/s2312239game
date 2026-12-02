    function draw() {
        ctx.fillStyle = "#111"; ctx.fillRect(0,0,width,height); ctx.save();
        let cx = width/2, cy = height/2, zoom = 1.0;
        if(deathFocus) { zoom = 1.0; cx = deathFocus.x; cy = deathFocus.y; }
        ctx.translate(width/2, height/2); ctx.scale(zoom, zoom); ctx.translate(-cx, -cy);
        if(shakeAmount > 1) ctx.translate((Math.random()-0.5)*shakeAmount, (Math.random()-0.5)*shakeAmount);
        [p1, p2].forEach(p => {
            
            if (p.charIdx === 55) {
                // 畫對手掉落的咖啡色圓點
                p.target.jianMeatDots.forEach(dot => {
                    ctx.beginPath();
                    ctx.arc(dot.x, dot.y, 6, 0, Math.PI * 2);
                    ctx.fillStyle = "#8B4513"; 
                    ctx.fill();
                    ctx.lineWidth = 1;
                    ctx.strokeStyle = "white";
                    ctx.stroke();
                });
                
                if (p.jianMeatTimer > 0) {
                ctx.font = "30px Arial";
                ctx.fillText("🥩", p.x - 15, p.y - p.radius - 25);
            }
            }
	// Slime Link Line
            if (p.charIdx === 42 && p.slLinkTarget) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y); ctx.lineTo(p.slLinkTarget.x, p.slLinkTarget.y);
                ctx.strokeStyle = "rgba(50, 205, 50, 0.7)";
                ctx.lineWidth = 6; ctx.stroke();
            }
	// Tolo (37) S3 Aura
            if (p.charIdx === 37 && p.tlS3Active) {
                ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(Date.now()/100);
                ctx.beginPath(); ctx.arc(0,0,100,0,Math.PI*2); ctx.fillStyle="rgba(128,128,128,0.3)"; ctx.fill();
                ctx.strokeStyle="gray"; ctx.lineWidth=2; ctx.stroke();
                ctx.restore();
            }
	// Lingpan (36) Crutch
            if (p.charIdx === 36 && p.lpCrutchOut && p.lpCrutchPos) {
                ctx.save(); ctx.translate(p.lpCrutchPos.x, p.lpCrutchPos.y);
                ctx.font = "35px Arial"; ctx.fillText("🩼", -15, 15);
                ctx.restore();
            }
	if (p.charIdx === 35) {
                p.clovisMines.forEach(m => {
                    if (m.state === 'warning') {
                        ctx.save(); ctx.translate(m.x, m.y);
                        ctx.beginPath(); ctx.arc(0, 0, 100, 0, Math.PI * 2);
                        ctx.fillStyle = "rgba(255, 0, 0, 0.2)"; ctx.fill();
                        ctx.strokeStyle = "red"; ctx.stroke();
                        ctx.restore();
                    } else if (m.state === 'hidden') {
                        ctx.save(); ctx.translate(m.x, m.y);
                        ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2);
                        ctx.fillStyle = "black"; ctx.fill();
                        ctx.restore();
                    }
                });
                if (p.clovisFlying) {
                    ctx.font = "60px Arial"; ctx.fillText("", -30, 20);
                }
            }
            if(p.charIdx === 54){
                if (p.nianUlt && p.target && p.target.hp > 0) {
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p.target.x, p.target.y);
                    ctx.strokeStyle = "cyan";
                    ctx.globalAlpha = 0.5; 
                    ctx.lineWidth = 5;
                    ctx.stroke();
                    ctx.font = "18px Arial";
                    let dx = p.target.x - p.x;
                    let dy = p.target.y - p.y;
                    for(let i=1; i<=12; i++) {
                        ctx.fillText("", p.x + dx*(i/12) - 9, p.y + dy*(i/12) + 9);
                    }
                    ctx.restore();
                }                 
            }
            // Constance Draw Features
            if (p.charIdx === 27) {
                if (p.consTetherActive && p.target && p.target.hp > 0) {
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p.target.x, p.target.y);
                    ctx.strokeStyle = "rgba(255, 105, 180, 0.5)";
                    ctx.lineWidth = 5;
                    ctx.stroke();
                    ctx.font = "18px Arial";
                    let dx = p.target.x - p.x;
                    let dy = p.target.y - p.y;
                    for(let i=1; i<=12; i++) {
                        ctx.fillText("❤️", p.x + dx*(i/12) - 9, p.y + dy*(i/12) + 9);
                    }
                    ctx.restore();
                }                 
                    if (p.consS3Active) {
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.beginPath();
                    ctx.arc(0, 0, 180, 0, Math.PI*2);
                    ctx.fillStyle = "rgba(255, 105, 180, 0.15)";
                    ctx.fill();
                    ctx.strokeStyle = "rgba(255, 105, 180, 0.8)";
                    ctx.lineWidth = 2;
                    ctx.stroke();
                    ctx.font = "24px Arial";
                    let t = Date.now() / 400;
                    for(let i=0; i<8; i++) {
                        let a = t + (i * Math.PI / 4);
                        let r = 80 + Math.sin(t*3 + i)*120;
                        ctx.fillText("❤️", Math.cos(a)*r - 12, Math.sin(a)*r + 12);
                    }
                    ctx.restore();
                }
            }

            if (p.isJimingUlt && p.jimingUltZone.active) { ctx.save(); ctx.translate(p.jimingUltZone.x, p.jimingUltZone.y); ctx.beginPath(); ctx.arc(0, 0, p.jimingUltZone.r, 0, Math.PI*2); ctx.fillStyle = "rgba(255, 255, 0, 0.1)"; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = "gold"; ctx.stroke(); ctx.restore(); }
            if (p.marsFireZones && p.marsFireZones.length > 0) { p.marsFireZones.forEach(z => { ctx.save(); ctx.translate(z.x, z.y); ctx.beginPath(); ctx.arc(0,0,60,0,Math.PI*2); ctx.fillStyle="rgba(255,69,0,0.3)"; ctx.fill(); ctx.restore(); }); }
            if (p.marsRing && p.marsRing.active) { 
                ctx.save(); ctx.translate(p.marsRing.x, p.marsRing.y); 
                ctx.beginPath(); ctx.arc(0,0,120,0,Math.PI*2); ctx.fillStyle="rgba(255,165,0,0.2)"; ctx.fill(); ctx.strokeStyle="orange"; ctx.stroke(); 
                ctx.restore(); 
            }
            if (p.charIdx === 1 && p.taiS1Active) {
                ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,300,0,Math.PI*2); ctx.fillStyle="rgba(255,50,0,0.3)"; ctx.fill(); ctx.strokeStyle="red"; ctx.stroke();
                ctx.restore();
            }

            if (p.charIdx === 46 && p.ksState == 2) {
                ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,80,0,Math.PI*2); ctx.strokeStyle="red"; ctx.stroke();
                ctx.restore();
            }
            
            if(p.charIdx === 51 && p.makShowcase == true){
                ctx.save(); ctx.translate(p.makX, p.makY); 
                ctx.beginPath(); ctx.arc(0,0,p.makRa,0,Math.PI*2); ctx.strokeStyle="gold";  ctx.lineWidth = 5; ctx.stroke();
                ctx.restore();
            }

            if (p.charIdx === 21 && p.divineWarning) {
                ctx.save(); ctx.translate(p.target.x, p.target.y); 
                ctx.beginPath(); ctx.arc(0,0,300,0,Math.PI*2); ctx.fillStyle="rgba(255,50,0,0.3)"; ctx.fill(); ctx.strokeStyle="red"; ctx.stroke();
                ctx.restore();
            }

            if (p.charIdx === 17 && p.writeStatus == true) {
                ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,225,0,Math.PI*2); ctx.fillStyle="pink"; ctx.fill(); ctx.strokeStyle="pink"; ctx.stroke();
                ctx.restore();
            }

            if (p.charIdx === 17 && p.aWave == true) {
                ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,750,0,Math.PI*2); ctx.fillStyle="blue"; ctx.fill(); ctx.strokeStyle="blue"; ctx.stroke();
                ctx.restore();
            }

            if(p.charIdx === 47 && p.musicStatus ==true){
                ctx.save();ctx.translate(p.x, p.y);
                ctx.beginPath(); ctx.arc(0, 0, 160, 0, Math.PI * 2); ctx.globalAlpha = 0.5; ctx.fillStyle="#477FBF";  ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle="#477FBF";ctx.stroke();
                ctx.beginPath(); ctx.arc(0, 0, 240, 0, Math.PI * 2); ctx.fillStyle="#5BBF47"; ctx.strokeStyle="#477FBF";ctx.stroke();
                ctx.restore();
            }

            if(p.charIdx === 17 && p.knockStatus ==true){
                ctx.save();ctx.translate(p.x, p.y);
                ctx.beginPath(); ctx.arc(0, 0, 175, 0, Math.PI * 2); ctx.fillStyle="pink";ctx.fill();ctx.strokeStyle="pink";ctx.stroke();
                ctx.restore();
            }
            
            // Jingshan S3 Aura
            if(p.charIdx === 25 && p.truthState) {
                ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,150,0,Math.PI*2); 
                ctx.fillStyle="rgba(128,0,128,0.2)"; ctx.fill(); 
                ctx.strokeStyle="purple"; ctx.lineWidth=2; ctx.stroke();
                ctx.restore();

            }
	
	// 🔴 新增雨昊的煙霧繪製
        [p1, p2].forEach(p => {
            if (p.charIdx === 31 && p.yhSmokes) {
                p.yhSmokes.forEach(smoke => {
                    ctx.save();
                    ctx.beginPath();
                    // 畫出直徑 100px (半徑 s.r，前面設定為 50) 的圓形
                    ctx.arc(smoke.x, smoke.y, smoke.r, 0, Math.PI * 2);
                    
                    // 填滿半透明灰色
                    ctx.fillStyle = "rgba(105, 105, 105, 0.5)"; // 灰色，50%透明度
                    ctx.fill();
                    
                    // 可以加一點淡淡的邊框讓它更好看 (可選)
                    ctx.lineWidth = 2;
                    ctx.strokeStyle = "rgba(169, 169, 169, 0.8)";
                    ctx.stroke();
                    ctx.restore();
                });
            }
        });
	// Seven-Star Marks (🍬)
            if (p.charIdx === 34) {
                p.qxMarks.forEach(m => {
                    ctx.save(); ctx.translate(m.x, m.y);
                    ctx.font = "35px Arial"; ctx.fillText("🍬", -18, 12);
                    ctx.restore();
                });
            }
	if (p.charIdx === 33 || p.mimOriginalCharIdx === 33) { 
                    // 繪製 🧩 碎片標記在血條上方
                    ctx.font = "14px Arial";
                    for(let i=0; i<p.mimPieces; i++) {
                        ctx.fillText("🧩", p.x - 35 + i * 15, p.y - 85);
                    }
                }
                
                if (p.mimMirror) {
                    ctx.save(); ctx.translate(p.mimMirror.x, p.mimMirror.y);
                    ctx.font = "35px Arial"; ctx.fillText("🪞", -15, 10);
                    ctx.restore();
                }
                if (p.mimS1Bird) {
                    ctx.save(); ctx.translate(p.mimS1Bird.x, p.mimS1Bird.y);
                    ctx.font = "24px Arial"; ctx.fillText("🕊️", -10, 10);
                    ctx.restore();
                }


	
	// Deep Sea (32) Zones
            if (p.charIdx === 32) {
                // 水灘
                p.shPuddles.forEach(puddle => {
                    ctx.save(); ctx.translate(puddle.x, puddle.y);
                    ctx.beginPath(); ctx.arc(0, 0, puddle.r, 0, Math.PI * 2);
                    ctx.fillStyle = "rgba(173, 216, 230, 0.4)"; ctx.fill(); // 淺藍色
                    ctx.strokeStyle = "rgba(135, 206, 250, 0.8)"; ctx.lineWidth = 2; ctx.stroke();
                    ctx.restore();
                });

                // 一技能漩渦
                p.shVortexes.forEach(v => {
                    ctx.save(); ctx.translate(v.x, v.y);
                    ctx.rotate(Date.now() / 300); 
                    ctx.beginPath(); ctx.arc(0, 0, 250, 0, Math.PI * 2);
                    ctx.fillStyle = "rgba(0, 0, 255, 0.1)"; ctx.fill();
                    ctx.strokeStyle = "rgba(65, 105, 225, 0.5)"; ctx.lineWidth = 5; ctx.setLineDash([15, 15]); ctx.stroke();
                    ctx.font = "80px Arial"; ctx.fillText("🌀", -40, 30);
                    ctx.restore();
                });

                // 三技能海浪長方形
                if (p.shS3Zone) {
                    let z = p.shS3Zone;
                    ctx.save(); ctx.translate(z.x, z.y); ctx.rotate(z.angle);
                    ctx.fillStyle = z.phase === 1 ? "rgba(0, 191, 255, 0.4)" : "rgba(173, 216, 230, 0.2)";
                    ctx.fillRect(0, -z.width/2, z.length, z.width);
                    ctx.strokeStyle = "rgba(0, 191, 255, 0.8)"; ctx.lineWidth = 2; ctx.strokeRect(0, -z.width/2, z.length, z.width);
                    ctx.restore();
                }
            }

	// Chain Link Line
            if (p.charIdx === 30) {
                let targetX = p.chainLinkTarget ? p.chainLinkTarget.x : (p.chainLinkPos ? p.chainLinkPos.x : null);
                let targetY = p.chainLinkTarget ? p.chainLinkTarget.y : (p.chainLinkPos ? p.chainLinkPos.y : null);
                if (targetX !== null && targetY !== null) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y); ctx.lineTo(targetX, targetY);
                    ctx.strokeStyle = "rgba(128, 128, 128, 0.6)";
                    ctx.lineWidth = 4; ctx.stroke();
                }
            }


            // Yifeng Nest
            if (p.charIdx === 29 && p.yfNest) {
                ctx.save(); ctx.translate(p.yfNest.x, p.yfNest.y);
                ctx.beginPath(); ctx.arc(0, 0, 250, 0, Math.PI*2);
                ctx.fillStyle = "rgba(169, 169, 169, 0.1)"; ctx.fill();
                ctx.strokeStyle = "rgba(169, 169, 169, 0.5)"; ctx.lineWidth = 2; ctx.stroke();
                ctx.font = "30px Arial"; ctx.fillText("🪹", -15, 10);
                ctx.restore();
            }

            // Yushan Plant Zones
            if (p.charIdx === 26) {
                p.plantZones.forEach(z => {
                    let currentR = z.r * (p.yushanEnhanced ? 1.4 : 1.0);
                    ctx.save();
                    ctx.translate(z.x, z.y);
                    if (z.type === 's1') {
                        ctx.beginPath(); ctx.arc(0, 0, currentR, 0, Math.PI * 2);
                        ctx.fillStyle = "rgba(0, 255, 0, 0.1)"; ctx.fill();
                        ctx.strokeStyle = "rgba(0, 255, 0, 0.5)"; ctx.stroke();
                        if (z.flowers) {
                            ctx.font = "16px Arial";
                            z.flowers.forEach(f => {
                                let fr = f.r * (p.yushanEnhanced ? 1.4 : 1.0);
                                ctx.fillText("💐", Math.cos(f.a) * fr - 8, Math.sin(f.a) * fr + 8);
                            });
                        }
                    } else if (z.type === 's3') {
                        ctx.beginPath(); ctx.arc(0, 0, currentR, 0, Math.PI * 2);
                        ctx.fillStyle = "rgba(0, 100, 0, 0.2)"; ctx.fill();
                        ctx.strokeStyle = "rgba(0, 100, 0, 0.8)"; ctx.lineWidth = 3; ctx.stroke();
                        
                    }
                    ctx.restore();
                });
            }

            if (p.charIdx === 10 && p.isCasting && p.cd.s3 > 0) { 
                for(let i=0; i<3; i++) { let ax = p.x + (Math.random()-0.5)*400; let ay = p.y + (Math.random()-0.5)*400; ctx.strokeStyle = "rgba(255,192,203,0.5)"; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(p.x, p.y); ctx.stroke(); }
            }

            if (p.charIdx === 12 && p.screaming == true){
                 ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,220,0,Math.PI*2); ctx.fillStyle="gray"; ctx.fill(); ctx.strokeStyle="gray"; ctx.stroke();
                ctx.restore();
            }

            if (p.charIdx === 47 && p.kikiUlt == true){
                 ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,100,0,Math.PI*2); ctx.fillStyle="#42A2FC"; ctx.fill(); ctx.strokeStyle="blue"; ctx.stroke();
                ctx.restore();
            }
            
            if (p.charIdx === 53 && p.mbSuper == true){
                 ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,150,0,Math.PI*2); ctx.fillStyle="gold"; ctx.fill(); ctx.strokeStyle="gold"; ctx.stroke();
                ctx.restore();
            }

            if (p.charIdx === 45 && p.jS2 == true){
                 ctx.save(); ctx.translate(p.x, p.y); 
                ctx.beginPath(); ctx.arc(0,0,200,0,Math.PI*2); ctx.fillStyle="white"; ctx.fill(); ctx.strokeStyle="white"; ctx.stroke();
                ctx.restore();
            }

            if (p.charIdx === 13 && p.cops.length > 0) {
                p.cops.forEach(cop => { ctx.font = "30px Arial"; ctx.fillText("👮‍♂️", cop.x-15, cop.y+15); });
            }

            if (p.charIdx === 15 && p.stoneS3 == true){
               ctx.strokeStyle = "gray"; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(p.x,p.y, p.radius + 15, 0, Math.PI*2); ctx.stroke();
            }

        });
        [p1, p2].forEach(p => {
            if(p.activeWarning) {
                ctx.save();
                const wx = p.activeWarning.x !== undefined ? p.activeWarning.x : p.x;
                const wy = p.activeWarning.y !== undefined ? p.activeWarning.y : p.y;
                ctx.translate(wx, wy); if(p.activeWarning.x === undefined) ctx.rotate(p.angle);
                ctx.globalAlpha = 0.6; ctx.fillStyle = p.activeWarning.color || "red";
                if(p.activeWarning.type === 'sector') { 
                    if(typeof(p.activeWarning.angle)!=="undefined"){
                        ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,p.activeWarning.r, -p.activeWarning.ap/2+p.activeWarning.angle, p.activeWarning.ap/2+p.activeWarning.angle); ctx.fill(); 
                    }else{
                        ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,p.activeWarning.r, -p.activeWarning.ap/2, p.activeWarning.ap/2); ctx.fill(); 
                        
                    }
                }
                else if(p.activeWarning.type === 'rect') { ctx.fillRect(0, -p.activeWarning.h/2, p.activeWarning.l, p.activeWarning.h); }
                else if(p.activeWarning.type === 'circle') { ctx.beginPath(); ctx.arc(0,0,p.activeWarning.r, 0, Math.PI*2); ctx.fill(); }
                ctx.restore();
            }
        });
        projectiles.forEach(p => p.draw());
        [p1, p2].forEach(p => {
            if(!p.isDying && p.isVisible) {
                ctx.save(); ctx.translate(p.x, p.y); 
                if(p.isRageMode) { ctx.strokeStyle = "red"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0,0, p.radius + 15, 0, Math.PI*2); ctx.stroke(); }
                if(p.shield > 0) { ctx.strokeStyle = "white"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0,0, p.radius + 8, 0, Math.PI*2); ctx.stroke(); }
                if(p.stateTimer > 0) { ctx.shadowBlur = 15; ctx.shadowColor = "orange"; }
                if(p.charIdx === 50 && p.moonPassive == true) { ctx.shadowBlur = 40; ctx.shadowColor = "yellow"; }
                if(p.charIdx === 47 && p.musicEnh == true) { ctx.shadowBlur = 40; ctx.shadowColor = "green"; }
                if(p.charIdx === 19 && p.respectState == true) { ctx.shadowBlur = 30; ctx.shadowColor = "red"; }
                if(p.charIdx === 16 && p.fightingState == true) { ctx.shadowBlur = 30; ctx.shadowColor = "red"; }
                if(p.charIdx === 16 && p.fightStacks >= 5) { ctx.shadowBlur = 70; ctx.shadowColor = "red"; }
                if(p.charIdx === 14 && p.forestUlt == true) { ctx.shadowBlur = 20; ctx.shadowColor = "orange"; }
                if(p.charIdx === 24 && p.zhenUltTimer > 0) { ctx.shadowBlur = 30; ctx.shadowColor = "red"; }
                if(p.charIdx === 49 && p.riseBuff == true){ctx.shadowBlur = 30; ctx.shadowColor = "yellow";}
                if(p.charIdx === 18 && p.autoaim == true) { ctx.shadowBlur = 20; ctx.shadowColor = "yellow"; }
                if(p.charIdx === 44 && p.ySuper == true) { ctx.shadowBlur = 50; ctx.shadowColor = "blue"; }
                if(p.charIdx === 21 && p.shine == true) { ctx.shadowBlur = 30; ctx.shadowColor = "gold"; };
                if(p.charIdx === 53 && p.mbEnh > 0) { ctx.shadowBlur = 50; ctx.shadowColor = "Gold"; }
                if(p.charIdx === 52 && p.axeEnh == true) { ctx.shadowBlur = 50; ctx.shadowColor = "Red"; } 
                if(p.target.axeFly == true) { ctx.shadowBlur = 50; ctx.shadowColor = "Orange"; } 
                if(p.charIdx === 21 && p.divineS3 == 3) { ctx.shadowBlur = 50; ctx.shadowColor = "orange"; }
                if(p.charIdx === 51 && p.makS3State == true) { ctx.shadowBlur = 50; ctx.shadowColor = "gold"; }
                if(p.charIdx === 21 && p.isTransparent) ctx.globalAlpha = 0.5;
                if(p.charIdx === 20 && p.jLauUlt == true) { ctx.shadowBlur = 30; ctx.shadowColor = "orange"; }
                if(p.status.frozen > 0) { ctx.fillStyle = "rgba(0,100,255,0.5)"; ctx.fillRect(-35, -35, 70, 70); }
                
                if(p.nianCube1 == true) { ctx.fillStyle = "rgba(0,100,255,0.5)"; ctx.fillRect(-35, -75, 80, 80); }
                if(p.nianCube2 == true) { ctx.fillStyle = "rgba(0,100,255,0.5)"; ctx.fillRect(-75, -30, 80, 80); }
                if(p.nianCube3 == true) { ctx.fillStyle = "rgba(0,100,255,0.5)"; ctx.fillRect(5, -15, 80, 80); }
                                
                if(p.charIdx === 8 && p.isTransparent) ctx.globalAlpha = 0.5;
                if(p.charIdx === 49 && p.isTransparent) ctx.globalAlpha = 0;
                ctx.rotate(p.angle); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(0,0, p.radius, 0, Math.PI*2); ctx.fill();
                ctx.fillStyle = "#fff"; ctx.fillRect(15, -5, 10, 10); 
                if(p.charIdx === 9) { ctx.font="20px Arial"; ctx.fillText("😂", -10, 5); }
                if(p.charIdx === 23 && p.uniS1 == true) { ctx.font="40px Arial"; ctx.fillText("🌍", -20, -40);  ctx.font="40px Arial"; ctx.fillText("🌕", -20, 70);}
                if(p.roasting === true) { ctx.font="40px Arial"; ctx.fillText("👉", -20, -40);  ctx.font="50px Arial"; ctx.fillText("🤣", -33, 13);}
                if(p.charIdx === 10) { ctx.font="20px Arial"; ctx.fillText("🌸", -10, 5); }
                if(p.stared == true) {ctx.font="35px Arial"; ctx.fillText("👁️", -10, 5); }
                if(p.charIdx === 16) { ctx.font="20px Arial"; ctx.fillText("🥊", -10, 5); }
                if(p.roasted === true) { ctx.font="50px Arial"; ctx.fillText("🤡", -33, 13); }
                if(p.charIdx === 20) { ctx.font="40px Arial"; ctx.fillText("9" , -22, 13); }
                if(p.charIdx === 22) { ctx.font="40px Arial"; ctx.fillText("👁️" , -33, 13); }
                if(p.charIdx === 20 && p.holdBall == true) { ctx.font="45px Arial"; ctx.fillText("⚽️", 30, 13); }
                if(p.charIdx === 25 && p.truthState) { ctx.font="40px Arial"; ctx.fillText("🔮", -20, -40); }
                if(p.charIdx === 26 && p.yushanEnhanced) { ctx.shadowBlur = 20; ctx.shadowColor = "lime"; }
	    if(p.charIdx === 33) { ctx.font="40px Arial"; ctx.fillText("🎭" , -33, 13); }
	    if(p.charIdx === 34) { ctx.font="40px Arial"; ctx.fillText("🥵" , -33, 13); }
	    if(p.charIdx === 35) { ctx.font="40px Arial"; ctx.fillText("🤓" , -33, 13); }
	    if(p.charIdx === 36) { ctx.font="40px Arial"; ctx.fillText("🤠" , -33, 13); }
	    if(p.charIdx === 37) { ctx.font="40px Arial"; ctx.fillText("🌪️" , -33, 13); }
                ctx.restore();
                if (p.charIdx === 6) {
                    p.soldiers.forEach(s => { ctx.save(); ctx.translate(s.x, s.y); ctx.fillStyle = s.type==='trap' ? 'rgba(100,100,100,0.5)' : '#4b0082'; ctx.beginPath(); ctx.arc(0,0,18, 0,Math.PI*2); ctx.fill(); if(s.type === 'soldier') { ctx.fillStyle = "red"; ctx.fillRect(-10, -20, 20, 3); ctx.fillStyle = "lime"; ctx.fillRect(-10, -20, 20 * (s.hp/s.maxHp), 3); } ctx.restore(); });
                }
                const bw = 100;
                if(p.charIdx !== 49 || p.riseTrans !== true) {ctx.fillStyle = "#333"; ctx.fillRect(p.x - bw/2, p.y - 65, bw, 10); ctx.fillStyle = "#2ecc71"; ctx.fillRect(p.x - bw/2, p.y - 65, bw * (p.hp/p.maxHp), 10); }
                if(p.charIdx === 55) {ctx.fillStyle = "black"; ctx.fillRect(p.x-34.3, p.y-65, 2, 7);ctx.fillRect(p.x-16.7, p.y-65, 2, 7);ctx.fillRect(p.x+0.9, p.y-65, 2, 7);ctx.fillRect(p.x+18.5, p.y-65, 2, 7);ctx.fillRect(p.x + 36.1, p.y-65, 2, 7)}
                if(p.shield > 0) { ctx.fillStyle = "white"; ctx.fillRect(p.x - bw/2, p.y - 67, Math.min(bw, bw * p.shield/p.maxHp), 4); }
                if(p.charIdx === 51) { ctx.fillStyle = "blue"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.makCount/3), 5); }
                if(p.charIdx === 50) { ctx.fillStyle = "yellow"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.moonPower/100), 5); }
                if(p.charIdx === 48) { ctx.fillStyle = "red"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.yinFuel/100), 5); }
                if(p.charIdx === 45) { ctx.fillStyle = "gray"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.jEnergy/2), 5); }
                if(p.charIdx === 3) { ctx.fillStyle = "red"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.rage/3), 5); }
                if(p.charIdx === 52) { ctx.fillStyle = "red"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.axeRage/6), 5); }
                if(p.charIdx === 18) { ctx.fillStyle = "white"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.ammo/4), 5); ctx.fillStyle = "black"; ctx.fillRect(p.x, p.y-75, 1, 5); }
                if(p.charIdx === 7) { ctx.fillStyle = "gold"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.funds/100), 5); ctx.fillStyle = "black"; ctx.fillRect(p.x, p.y-75, 1, 5); }
                if(p.charIdx === 19) {ctx.fillStyle = "gray"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.leoEnAtk/3),5);}
                if(p.charIdx === 24) {ctx.fillStyle = "red"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.blood/3),5);}

                if(p.charIdx === 53) {ctx.fillStyle = "yellow"; ctx.fillRect(p.x - bw/2, p.y + 55, bw * (p.mbTimer/5000),5);}
                if(p.charIdx === 53) {ctx.fillStyle = "orange"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.mbMango/5),5);}
                if(p.charIdx === 51 && p.makS2State == true){ctx.fillStyle = "purple"; ctx.fillRect(p.x - bw/2, p.y + 35, bw * (p.makTimer/5000),5);}
                if(p.charIdx === 19) {ctx.fillStyle = "brown"; ctx.fillRect(p.x - bw/2, p.y + 35, bw * (p.soundAmount/500),5);}
                if(p.charIdx === 3) {ctx.fillStyle = "purple"; ctx.fillRect(p.x - bw/2, p.y + 55, bw * (p.rageEnhTimer/5000),5);}
                if(p.charIdx === 44) {ctx.fillStyle = "blue"; ctx.fillRect(p.x - bw/2, p.y + 35, bw * (p.yCombo/8),5);}
                if(p.charIdx === 20) {ctx.fillStyle = "blue"; ctx.fillRect(p.x - bw/2, p.y + 35, bw * (p.jlauPerformance/5),5);ctx.fillStyle = "black"; ctx.fillRect(p.x-30, p.y+35, 1, 5);ctx.fillRect(p.x-10, p.y+35, 1, 5);ctx.fillRect(p.x+10, p.y+35, 1, 5);ctx.fillRect(p.x+30, p.y+35, 1, 5);}
                
                if(p.charIdx === 10) { ctx.fillStyle = "pink"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.capacity/2500), 5); }
                if(p.charIdx === 11) { ctx.fillStyle = "red"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.energy/1000), 5); ctx.fillStyle="black"; ctx.fillRect(p.x, p.y-75, 1, 5); }
                if(p.charIdx === 14) { ctx.fillStyle = "green"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.luckStacks/6), 5); ctx.fillStyle="black"; ctx.fillRect(p.x, p.y-75, 1, 5); }
                if(p.charIdx === 1) { ctx.fillStyle = "orange"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.flame/150), 5);}
                if(p.charIdx === 47) { ctx.fillStyle = "#FACD50"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.musicNotes/100), 5);}
                if(p.charIdx === 47 && p.musicShield >= 1) {ctx.fillStyle = "#8FC9FF"; ctx.fillRect(p.x - bw/2, p.y + 35, bw * (p.musicShield/1500),5);}
                if(p.charIdx === 44) { ctx.fillStyle = "cyan"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.yProtection/100), 5);}
                if( p.charIdx === 34) { ctx.fillStyle = "lime"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.qxEnergy/100), 5); ctx.fillStyle = "black"; ctx.fillRect(p.x, p.y-75, 1, 5);}
                if(p.charIdx === 23 && p.uniState == 1) { ctx.fillStyle = "rgba(0, 36, 122, 1)"; ctx.fillRect(p.x - bw/2, p.y - 75, bw, 5);}
                if(p.charIdx === 23 && p.uniState == 2) { ctx.fillStyle = "green"; ctx.fillRect(p.x - bw/2, p.y - 75, bw, 5);}
                if(p.charIdx === 23 && p.uniState == 3) { ctx.fillStyle = "orange"; ctx.fillRect(p.x - bw/2, p.y - 75, bw, 5);}
                if(p.charIdx === 6 && p.commanderMode == true) { ctx.fillStyle = "purple"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.stateTimer/40000), 5);}
                if(p.charIdx === 15) { ctx.fillStyle = "gray"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.stoneAtkStore/3), 5); }
                if(p.charIdx === 16) { ctx.fillStyle = "rgba(2, 94, 0, 1)"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.fightStacks/5), 5); }
	    if(p.charIdx === 35) { ctx.fillStyle = "lime"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.clovisEnergy/100), 5); ctx.fillStyle="black"; ctx.fillRect(p.x, p.y-75, 1, 5); }
	    if(p.charIdx === 37) { ctx.fillStyle = "gray"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.tlBalance/100), 5); ctx.fillStyle = "black"; ctx.fillRect(p.x, p.y-75, 1, 5);}
                if(p.charIdx === 25) { ctx.fillStyle = "purple"; ctx.fillRect(p.x - bw/2, p.y - 75, bw * (p.jsStacks/50), 5); ctx.fillStyle = "black"; ctx.fillRect(p.x, p.y-75, 1, 5); }
                let sTxt = ""; if(p.isUntouchable) sTxt+="👻"; if(p.shield>0) sTxt+="🛡️"; if(p.status.stunned>0) sTxt+="💫"; if(p.buffs.slow<1.0) sTxt+="🐢"; if(p.heartBroken>0) sTxt+="💔";
                if(p.charIdx !== 8 && p.wounds > 0) { let flash = (p.woundTimer < 1000 && Math.floor(Date.now()/100)%2===0) ? "" : "♦️"; if(flash) sTxt += flash + p.wounds; }
                if(p.charIdx === 9 && p.activeMarks.length > 0) sTxt += "⏱️";
                if(p.charIdx === 12 && p.chewing) sTxt += p.chewingState === 'vomit' ? "🤮" : (p.chewingState==='yummy'?"😋":"👅");
                if(p.status.taunted > 0) sTxt += "🤬";
				if(p.target.kCanHeal == false) sTxt += "🤕"
                if(p.status.losegrip > 0) sTxt += "🙌"
                if(p.status.disarmed > 0) sTxt += "⛓️";
                if(p.status.frozen > 0) sTxt += "💀";
                if(p.status.bound > 0) sTxt += "🌿";
                if(p.status.divineShow > 0) sTxt += "";
                if(p.status.glitter > 0) sTxt += "🌟";
                if(p.target && p.target.charIdx === 27 && (p.target.consTetherActive || (p.target.consS3Active && dist(p, p.target) <= 350 && p.status.taunted > 0))) sTxt += "😍";
                if(p.charIdx === 15 && p.stoneUndying == true) sTxt += "🈵" ;
                ctx.font = "20px Arial"; ctx.fillStyle = "white"; ctx.fillText(sTxt, p.x - 30, p.y - 85);
                if(p.showShush) { ctx.font = "60px Arial"; ctx.fillText("🤫", p.x, p.y); }
                if(p.status.chill > 0){ ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("😌", p.x - 20, p.y - 110); }
                if (p.status.superArmor > 0) { ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("🪬", p.x - 20, p.y - 110); }
                if (p.status.divineMark > 0) { ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("⚜️", p.x - 20, p.y - 110); }
                if (p.status.dusted > 0) { ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("🌫️", p.x - 20, p.y - 110); }
                if (p.status.calm > 0) { ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("😶", p.x - 20, p.y - 110); }
                if (p.status.insane > 0) { ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("😡", p.x - 20, p.y - 110); }
                if (p.target.mbMango > 0) { ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("🥭", p.x - 20, p.y - 110); }
                if (p.target.mbPineapple == true) { ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("🍍", p.x - 20, p.y - 110); }
                if (p.status.high > 0) { ctx.font = "40px Arial"; ctx.fillStyle = "white"; ctx.fillText("🥵", p.x - 20, p.y - 110); }
            } else if(p.isDying) { for(let i=0; i<1; i++) particles.push(new Particle(p.x+(Math.random()-0.5)*50, p.y+(Math.random()-0.5)*50, "#fff", 'death')); }
        });
        [p1, p2].forEach(p => { 
        if(p.candleClone) { ctx.save(); ctx.translate(p.candleClone.x, p.candleClone.y); ctx.font = "40px Arial"; ctx.fillText("🕯️", -20, 20); ctx.restore(); }
        if(p.flowerClone) { ctx.save(); ctx.translate(p.flowerClone.x, p.flowerClone.y); ctx.font = "60px Arial"; ctx.fillText("🏵️", -20, 20); ctx.restore(); }
        if(p.timerClone) { ctx.save(); ctx.translate(p.timerClone.x, p.timerClone.y); ctx.font = "60px Arial"; ctx.fillText("🕜", -20, 20); ctx.restore(); }
        if(p.bokeClone) { ctx.save(); ctx.translate(p.bokeClone.x, p.bokeClone.y); ctx.font = "40px Arial"; ctx.fillText("👤", -20, 20); ctx.restore(); }
        if(p.sunClone) { ctx.save(); ctx.translate(p.sunClone.x, p.sunClone.y); ctx.font = "40px Arial"; ctx.fillText("🌞", -20, 20); ctx.restore(); } 
        if (p.status.bound > 0) {
            ctx.save(); ctx.translate(p.x, p.y); ctx.font = "24px Arial";
            let t = Date.now() / 300;
            for(let i=0; i<8; i++) {
                let a = t + (i * Math.PI / 4);
                ctx.fillText("🌿", Math.cos(a)*35 - 12, Math.sin(a)*35 + 12);
            }
            ctx.restore();
        }

        if (p.status.divineShow > 0) {
            ctx.save(); ctx.translate(p.x, p.y); ctx.font = "24px Arial";
            let t = Date.now() / 320;
            for(let i=0; i< p.divineEnh/3; i++) {
                let a = t + (i * Math.PI / 3);
                ctx.fillText("🟡", Math.cos(a)*65 - 12, Math.sin(a)*65 + 12);
            }
            ctx.restore();
        }

        });
        particles.forEach(p => p.draw());
        floatTexts.forEach(t => { ctx.fillStyle = t.color; ctx.font = "bold 24px Arial"; ctx.fillText(t.text, t.x, t.y); });
        ctx.restore();
    }
