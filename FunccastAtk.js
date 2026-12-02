    function castAtk(p) {
        const joy = p.id === 1 ? p1Touch : p2Touch;
        if(p.cd.atk > 0 || p.isLock || p.hp <= 0 || p.status.losegrip > 0) return; 
         p.atkSpd = CHAR_DATA[p.charIdx].atkInt;
    
    if(p.charIdx === 55){
        p.activeWarning = { type:'sector', r: 180, ap: Math.PI/2, color: 'purple' };
        setGameTimeout(() => { p.activeWarning = null; 
        if(dist(p, enemy) < 180) { let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); let diff = Math.abs(ang - p.angle); if(diff > Math.PI) diff = 2*Math.PI - diff; if(diff < Math.PI/4) { 
            if(p.jianS3){projectiles.push(new Projectile(p.target.x, p.target.y, p.angle, 0, "orange", 0, p.target, "🟤", 0.8, 200, (e) =>{
                    p.heal(75)
                    setGameTimeout(()=> p.jianS3 = false, 15000)
                    }, 15, false, false, false, false));}
                    
            let dmg = 50 * (1+((6 - p.kinState)* 0.1)); enemy.takeDamage(dmg);} }  }, 200);
        CHAR_DATA[55].atkInt = 1500 / (p.jianS3buff + (1+(0.2 * (6 - p.kinState))))
    }
    
    if(p.charIdx === 54){
        projectiles.push(new Projectile(p.x, p.y, p.angle, 30, "yellow", 50 * p.buffs.atk, p, "🌐", 1.3, false, (e) => {
            enemy.buffs.slow = 0.8
            if(p.nianCrit == true){
            if(p.target.charIdx == 44){
              
            } else {
                let dmg = p.target.maxHp * 0.02
                enemy.trueDamage(dmg)
            }
        }
        }, 25))
        
    }
    
    if(p.charIdx === 53){
        if(p.mbState == 1){
        projectiles.push(new Projectile(p.x, p.y, p.angle, 30, "yellow", 90 * p.buffs.atk, p, "", 1.2, false, (e) => {
            if (p.mbPineapple != true){
                p.mbMango += 1
            } else {
                enemy.trueDamage(28 * p.buffs.atk)
            }
        }, 25))
       } else {
           if(p.mbEnh <= 0){
           for(let i=0; i<5; i++) {
                    let ang = p.angle - Math.PI/4 + (Math.PI/2 * (i/5));
                    projectiles.push(new Projectile(p.x, p.y, ang, 25, "orange", 26 * p.buffs.atk, p, "", 0.5, 200, (e) =>{
                    if (p.mbPineapple != true){
                          p.mbMango += 1
                         }    
                    }, 15, false, false, false, false));
                }
           } else {
               p.mbEnh -= 1;
               for(let i=0; i<5; i++) {
                    let ang = p.angle - Math.PI/4 + (Math.PI/2 * (i/5));
                    projectiles.push(new Projectile(p.x, p.y, ang, 25, "orange", 30 * p.buffs.atk, p, "", 0.5, 200, (e) =>{
                    p.cd.atk = 100
                    if (p.mbPineapple != true){
                          p.heal(28*p.buffs.atk)
                          p.mbMango += 1
                         }    
                    }, 15, false, false, false, false));
                }
           }
       }
    }
    
    if(p.charIdx === 52){
        
        if(p.axeEnh === false){
            CHAR_DATA[52].atkInt = 900 * p.axeInt
        p.activeWarning = { type:'sector', r: 120, ap: Math.PI/2, color: 'red' };
        setGameTimeout(() => { p.activeWarning = null; 
        if(dist(p, enemy) < 120) { let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); let diff = Math.abs(ang - p.angle); if(diff > Math.PI) diff = 2*Math.PI - diff; if(diff < Math.PI/4) { 
            p.target.takeDamage(100 + p.axeRage * 12)
            if(p.axeS2 == true){
                p.heal(120)
            }
            if(p.axeS3 == true){
                p.heal((100 + p.axeRage * 12) * 0.5)
                p.target.trueDamage((100 + p.axeRage * 12) * 0.2)
            }
        }
       }
      }, 200)
        } else {
            CHAR_DATA[52].atkInt = 100
            p.addShield(120);
            p.axeCanHit = true
            p.axeEnh = false
            let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1)
            aimAngle = Math.atan2(joy.joyY, joy.joyX); 
            p.angle = aimAngle; 
            let tx = p.x + Math.cos(aimAngle)*250, ty = p.y + Math.sin(aimAngle)*250; 
            if(dist(p, p.target) < 50){if(p.axeCanHit == true){
                if(p.axeS2 == true){
                p.heal(120)
            }
            if(p.axeS3 == true){
                p.heal((150 + p.axeRage * 18) * 0.5)
                p.target.trueDamage((150 + p.axeRage * 18) * 0.2)
            }
                p.axeCanHit = false; p.target.takeDamage(150 + 18 * p.axeRage);}}
            let sInt = setGameInterval(() => { if(dist(p, p.target) < 50){if(p.axeCanHit == true){
                if(p.axeS2 == true){
                p.heal(120)
            }
            if(p.axeS3 == true){
                p.heal((150 + p.axeRage * 18) * 0.5)
                p.target.trueDamage((150 + p.axeRage * 18) * 0.2)
            }
                p.axeCanHit = false; p.target.takeDamage(150 + 18*p.axeRage);}}; p.x += (tx - p.x)*0.1; p.y += (ty - p.y)*0.1; }, 16); setGameTimeout(() => {clearInterval(sInt)}, 150);
            
            
        }
    }

    if(p.charIdx === 51){
        if(p.makCount == 3){
            if(p.makS3State == true){
            p.cd.atk = 800;
             }
            projectiles.push(new Projectile(p.x, p.y, p.angle, 20, "gray", 130 * p.buffs.atk, p, "⏱️", 1.5, false, (e) => {
            p.makCount = 0;
            e.cd.s1 += 1000;
            e.cd.s2 += 1000;
            e.cd.s3 += 1000;
            shakeAmount = 30;
            for(let i=0; i<5; i++){ 
                particles.push(new Particle(e.x, e.y, "gray", "normal", "😵‍💫"));
            };     
        }, 25));
        } else {
            if(p.makS3State == true){
            p.cd.atk = 800;
            }
            projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 110 * p.buffs.atk, p, "⏱️", 1.1, false, (e) => {
            p.makCount += 1;
        }, 15));
      }
    }

    if(p.charIdx === 50){
        projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 95, p, "🌕", 1, 250, (e) => {
            p.moonPower += 10
            let startX = enemy.x, startY = enemy.y; 
            for(let i=0; i<5; i++){ 
                particles.push(new Particle(startX + (p.x-startX)*i/5, startY + (p.y-startY)*i/5, "gray", "normal", "🌙"));
            };     
        }, 25));
        setGameTimeout(()=> p.moonPower += 5, 500)
    }

    if(p.charIdx === 49){
        p.riseTrans = false;
        p.isTransparent = false;
       if(p.riseEnh == true){
        shakeAmount = 20;
        p.riseEnh = false;
        p.activeWarning = { type:'circle', r: 120, x: p.x, y: p.y, color: 'white' }; 
        setGameTimeout(()=>{ p.activeWarning = null; if(dist(p, p.target) < 130) {
            enemy.applyStatus("stunned", 200);
            if(p.riseBuff == true){enemy.takeDamage(448);p.heal(135 + ((p.maxHp - p.hp)*0.1))} else {p.heal(135 + ((p.maxHp - p.hp)*0.1));enemy.takeDamage(320)}
            let c = 0;
            let rd = setGameInterval(()=> {
                if(c < 10 && dist(p, p.target) < 50){
                let tx = (enemy.x - p.x)/ (11 - c);
                let ty = (enemy.y - p.y)/ (11 - c);
                p.x += tx; p.y += ty;
                c++
                }else{clearInterval(rd);}},10)
            } }, 100); 
       } else {
        p.activeWarning = { type:'rect', l: 175, h: 30, color: "white"}; setGameTimeout(() => { if(dist(p, enemy) < 175) { enemy.takeDamage(80, 1); } p.activeWarning = null; }, 100); 
       }
    }

    if(p.charIdx === 48){
        if(p.yinFuel >= 5){
        let i = 0;
        p.buffs.speed += 0.35
        p.yinFuel -= (5 / p.yinCost);
        if(p.target.status.dusted >= 1){
            let syf = setGameInterval(()=> {if(i<2){i++; projectiles.push(new Projectile(p.x, p.y, p.angle, 15, "gray", (10 * p.buffs.atk) * 1.5, p, "🔥", 1.0, 200 + p.yinLength, null, 20, false, false, false, false));} else {clearInterval(syf); i=0}},200)
        } else {
            let yf = setGameInterval(()=> {if(i<2){i++; projectiles.push(new Projectile(p.x, p.y, p.angle, 15, "gray", 10 * p.buffs.atk, p, "🔥", 1.0, 200 + p.yinLength, null, 20, false, false, false, false));} else {clearInterval(yf); i=0}},200)}
        }
    }

    if(p.charIdx === 47){
         if(p.kikiUlt == false){
            if(p.musicEnh == false){
            projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 95, p, "🟠", 0.85, 600, (e) => {
                        p.heal(25);       
                        p.musicNotes += 5;             
        }, 25));
         } else {
            p.musicEnh = false;
            projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 133, p, "🪕", 0.99, 600, (e) => {
                        p.heal(80);
                        p.cd.atk = 0;
                        p.target.slow = 0.2       
                        p.musicNotes += 12
                        p.cd.s1 -= 1000             
        }, 25));
            let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1)
            aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; let tx = p.x + Math.cos(aimAngle)*250, ty = p.y + Math.sin(aimAngle)*250; let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.05; p.y += (ty - p.y)*0.05; }, 16); setGameTimeout(() => {clearInterval(sInt)}, 150);
         }
         } else {
            p.cd.atk = 0;
         }
    }

    if(p.charIdx === 46){
	    if(p.bloodBlade == true){
			p.cd.atk = 300;
	}
        if(p.kaState == 1){
           p.activeWarning = { type:'rect', l: 150, h: 20, color:'purple'}; 
		   if(p.bloodBlade == true){p.cd.atk = 300;}
        setGameTimeout(() => { if(dist(p, enemy) < 150) {
			p.cd.s2 -= 1000;
        if(p.status.calm > 0){p.heal(50)} if(p.status.insane > 0){p.takeDamage(30)} 
        if(p.hp > 1750){
        enemy.takeDamage(30 * p.buffs.atk, 1);}
        if(p.hp <= 1750 && p.hp > 1050){
            let wave = 0;
             let ln = Math.floor(Math.random() * 3) + 2;
             let lc = setGameInterval(()=> {
             wave++;
             if(wave <= ln){
              enemy.takeDamage(30 * p.buffs.atk, 1);
              } else {
                clearInterval(lc)}
             }, 200)
        }
        if(p.hp <= 1050){
            let wave = 0;
             let ln = Math.floor(Math.random() * 3) + 3;
             let lc = setGameInterval(()=> {
             wave++;
             if(wave <= ln){
              enemy.takeDamage(30 * p.buffs.atk, 1);
              } else {
                clearInterval(lc)}
             }, 200)
        }
        shakeAmount=5;} p.activeWarning = null; }, 100);  

        }
        
        if(p.kaState == 2){

        p.activeWarning = { type:'rect', l: 180, h: 60, color: 'yellow'}; 
        setGameTimeout(() => { if(dist(p, enemy) < 180) {
        p.kaState = 1
        let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x);
        enemy.x += Math.cos(ang) * 60; enemy.y += Math.sin(ang) * 60;
        enemy.applyStatus("stunned", 600)
        if(p.status.calm > 0){p.heal(50)} if(p.status.insane > 0){p.takeDamage(30)} 
        if(p.hp > 1750){
        enemy.takeDamage(70 * p.buffs.atk, 1);}
        if(p.hp <= 1750 && p.hp > 1050){
            let wave = 0;
             let ln = Math.floor(Math.random() * 3) + 2;
             let lc = setGameInterval(()=> {
             wave++;
             if(wave <= ln){
              enemy.takeDamage(70 * p.buffs.atk, 1);
              } else {
                clearInterval(lc)}
             }, 200)
        }
        if(p.hp <= 1050){
            let wave = 0;
             let ln = Math.floor(Math.random() * 3) + 3;
             let lc = setGameInterval(()=> {
             wave++;
             if(wave <= ln){
              enemy.takeDamage(70 * p.buffs.atk, 1);
              } else {
                clearInterval(lc)}
             }, 200)
        }
        shakeAmount=5;} p.activeWarning = null; }, 100);  
        
        }

        if(p.kaState == 3){

        p.activeWarning = { type:'rect', l: 200, h: 80, color: 'red'}; 
        setGameTimeout(() => { if(dist(p, enemy) < 200) {
		p.cd.s2 -= 1000;
        enemy.applyStatus("stunned", 600)
        p.kaState = 1;
        if(p.status.calm > 0){p.heal(50)} if(p.status.insane > 0){p.takeDamage(30)} 
        if(p.hp > 1750){
        enemy.takeDamage(120 * p.buffs.atk, 1);}
        if(p.hp <= 1750 && p.hp > 1050){
            let wave = 0;
             let ln = Math.floor(Math.random() * 3) + 2;
             let lc = setGameInterval(()=> {
             wave++;
             if(wave <= ln){
              enemy.takeDamage(120 * p.buffs.atk, 1);
              } else {
                clearInterval(lc)}
             }, 200)
        }
        if(p.hp <= 1050){
            let wave = 0;
             let ln = Math.floor(Math.random() * 3) + 3;
             let lc = setGameInterval(()=> {
             wave++;
             if(wave <= ln){
              enemy.takeDamage(120 * p.buffs.atk, 1);
              } else {
                clearInterval(lc)}
             }, 200)
        }
        shakeAmount=5;} p.activeWarning = null; }, 100);  
        

        }
    }
    
    if(p.charIdx === 45){
        if(p.jEnergy <= 1){
        projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "yellow", 91 * p.buffs.atk, p, "👅", 1.5, null, null, 5));
        p.jEnergy += 1;
        } else {
        p.jEnergy = 0;
        projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 91, p, "🍆", 1.5, 600, (e) => {
                        e.applyStatus("high", 5000)                    
        }, 25));
        }
    }

    if(p.charIdx === 44){
        projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "gray", 0, p, "💧", 0.85, 600, (e) => {
                        let dmg = 21
                        p.yProtection += 1
                        e.takeDamage(dmg, 21);
                        if(p.ySuper){
                          p.cd.atk = 10;
                        }
                    }, 25));
    }

    if (p.charIdx === 43) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            let atkSpdMult = 1 + (p.dxAppliedAtkSpdBuff || 0);

            if (p.dxEnhancedAtk > 0) {
                // 強化普攻
                p.dxEnhancedAtk--;
                p.cd.atk = 100; 
                
                p.activeWarning = { type: 'circle', r: 100, x: p.target.x, y: p.target.y, color: 'rgba(255,0,0,0.5)' };
                p.x += Math.cos(aimAngle) * 15; p.y += Math.sin(aimAngle) * 15; 
                
                setGameTimeout(() => {
                    p.activeWarning = null;
                    if (dist(p, p.target) <= 100 + p.target.radius) {
                        p.target.takeDamage(80 * p.buffs.atk, 43);
                        p.heal(50); 
                        p.cd.s1 = Math.max(0, p.cd.s1 - 1000); 
                        p.cd.s2 = Math.max(0, p.cd.s2 - 1000);
                        p.cd.s3 = Math.max(0, p.cd.s3 - 3000);
                        shakeAmount = 10;
                    }
                    for(let i=0; i<15; i++) particles.push(new Particle(p.target.x, p.target.y, "red", "normal", "🩸", 1.5));
                }, 50);

            } else {
                p.cd.atk = CHAR_DATA[43].atkInt / atkSpdMult;
                
                if (p.dxState === 0) {
                    if(dist(p, p.target)>150){p.cd.atk = 0;return;}
                    // 單刀普攻 (已修復判定 Bug)
                    let rectW = 200, rectH = 40;
                    p.activeWarning = { type: 'rect', l: rectW, h: rectH, angle: aimAngle, color: 'rgba(255, 0, 0, 0.4)' };
                    
                    let hasHit = false; // 新增：用來確保只會造成一次傷害
                    
                    let dashInt = setGameInterval(() => {
                        p.x += Math.cos(aimAngle) * 12; p.y += Math.sin(aimAngle) * 12;
                        
                        // 在衝刺期間每幀檢測，確保穿透時 100% 命中
                        if (!hasHit) {
                            let vX = p.target.x - p.x; let vY = p.target.y - p.y;
                            let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                            let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                            
                            if (localX >= 0 && localX <= rectW && Math.abs(localY) <= rectH / 2 + p.target.radius) {
                                p.target.takeDamage(170 * p.buffs.atk, 43);
                                shakeAmount = 5;
                                hasHit = true; // 打中就標記，不會重複扣血
                            }
                        }
                    }, 16);

                    setGameTimeout(() => {
                        clearInterval(dashInt);
                        p.activeWarning = null;
                    }, 150);
                } else {
                    // 雙刀普攻
                    p.activeWarning = { type: 'sector', r: 180, ap: Math.PI / 1.5, angle: p.angle, color: 'rgba(255, 0, 0, 0.4)' };
                    setGameTimeout(() => {
                        p.activeWarning = null;
                        let distToTarget = Math.hypot(p.target.x - p.x, p.target.y - p.y);
                        let angleToTarget = Math.atan2(p.target.y - p.y, p.target.x - p.x);
                        let angleDiff = Math.abs(angleToTarget - aimAngle);
                        if (angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;
                        
                        if (distToTarget <= 180 + p.target.radius && angleDiff <= Math.PI / 3) {
                            p.target.takeDamage(150 * p.buffs.atk, 43);
                            shakeAmount = 5;
                        }
                    }, 100);
                }
            }
            return;
        }
	if (p.charIdx === 42) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            let atkSpdMult = 1 + (p.slAppliedAtkSpdBuff || 0);
            p.cd.atk = CHAR_DATA[42].atkInt / atkSpdMult;

            if (p.slEnhancedAtk && (p.slLinkTarget || p.slLinkPos)) {
                if (p.slLinkTarget) {
                    // 強化普攻(連中敵人)：互換位置
                    let tx = p.target.x; let ty = p.target.y;
                    p.target.x = p.x; p.target.y = p.y;
                    p.x = tx; p.y = ty;
                    
                    p.target.takeDamage(200 * p.buffs.atk, 42);
                    p.target.applyStatus('stunned', 1000); 
                    
                    shakeAmount = 25;
                    floatTexts.push(new FloatText(p.x, p.y - 80, "互換落地！", "lime"));
                    for(let i=0; i<20; i++) particles.push(new Particle(p.target.x, p.target.y, "lime", "normal", "💥", 1.5));
                } else if (p.slLinkPos) {
                    // 💡 改動：強化普攻(連中空地)：高速飛向目的點
                    p.isCasting = true; p.isUntouchable = true;
                    let tx = p.slLinkPos.x; let ty = p.slLinkPos.y;
                    let sInt = setGameInterval(() => {
                        p.x += (tx - p.x)*0.3; p.y += (ty - p.y)*0.3;
                        if (Math.hypot(tx - p.x, ty - p.y) < 20) {
                            clearInterval(sInt); p.isCasting = false; p.isUntouchable = false;
                            floatTexts.push(new FloatText(p.x, p.y - 80, "抵達！", "lime"));
                            shakeAmount = 10;
                        }
                        particles.push(new Particle(p.x, p.y, "lime", "normal", "", 1.5));
                    }, 16);
                }
                
                // 解除連接並獲得增益
                p.slLinkTarget = null; p.slLinkPos = null; p.slLinkTimer = 0; p.slEnhancedAtk = false; p.slS2StickyBuff = 3000; 
            } else {
                // 普通普攻：超細長綠色長方形
                let rectW = 280, rectH = 15;
                p.activeWarning = { type: 'rect', l: rectW, h: rectH, angle: aimAngle, color: 'rgba(50,205,50,0.5)' };
                setGameTimeout(() => {
                    p.activeWarning = null;
                    let vX = p.target.x - p.x; let vY = p.target.y - p.y;
                    let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                    let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                    
                    if (localX >= 0 && localX <= rectW && Math.abs(localY) <= rectH / 2 + p.target.radius) {
                        p.target.takeDamage(135 + p.buffs.atk, 42);
                        p.target.applyStatus('slow', 1000);
                        p.target.buffs.slow = Math.min(p.target.buffs.slow, 0.95); 
                        shakeAmount = 5;
                    }
                }, 50);
            }
            return;
        }
	if (p.charIdx === 41) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            
            // 計算大招攻速加成 (攻速上升 20% = 間隔縮小)
            let currentAtkInt = 950;
            if (p.nhS3AtkSpdTimer > 0) currentAtkInt *= 0.8; 
            p.cd.atk = currentAtkInt;
            
            if (!p.nhIsRanged) {
                // 近戰普攻：紅色扇形範圍 110 點傷害
                let rectW = 80, rectH = 30; 
                p.activeWarning = { type: 'rect', l: rectW, h: rectH, angle: p.angle, color: "red" };
                setGameTimeout(() => { p.activeWarning = null; }, 100);
                
                let distToTarget = Math.hypot(p.target.x - p.x, p.target.y - p.y);
                let angleToTarget = Math.atan2(p.target.y - p.y, p.target.x - p.x);
                let angleDiff = Math.abs(angleToTarget - aimAngle);
                if (angleDiff > Math.PI) angleDiff = 2 * Math.PI - angleDiff;
                
                if (distToTarget <= 80 + p.target.radius && angleDiff <= Math.PI / 4) {
                    let dmg = 110 * p.buffs.atk;
                    p.target.takeDamage(dmg, 41);
                    if (p.nhNightfallActive) p.heal(dmg * 0.6); // 60% 吸血
                    for(let i=0; i<10; i++) particles.push(new Particle(p.target.x, p.target.y, "red", "normal", "🩸", 1.2));
                }
            } else {
                // 遠程普攻：0.5秒內連續發射三次高速 🔪 emoji
                aimAngle = p.angleCalculate("auto")
                let shots = 0;
                let sInt = setGameInterval(() => {
                    shots++;
                    projectiles.push(new Projectile(p.x, p.y, aimAngle + (Math.random()-0.5)*0.2, 22, "gray", 0, p, "🔪", 1.5, 600, (e) => {
                        let dmg = 35 * p.buffs.atk;
                        e.takeDamage(dmg, 41);
                        if (p.nhNightfallActive) p.heal(dmg * 0.6);
                    }, 25));
                    if (shots >= 3) clearInterval(sInt);
                }, 500 / 3);
            }
            return;
        }
	if (p.charIdx === 40) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            if (p.zzS2EnhancedAtk) {
                // 強化普攻 (大範圍、極速、真傷、暈眩)
                p.zzS2EnhancedAtk = false;
                projectiles.push(new Projectile(p.x, p.y, aimAngle, 35, "cyan", 0, p, "▬", 3.0, 900, (e) => {
                    let dmg = 180* 1.5 * p.buffs.atk; // 強化給予倍率真傷
                    e.trueDamage(dmg);
                    if(e.hp <= 0) { e.hp = 1; e.takeDamage(9999, 40); }
                    else { }
                    e.applyStatus('stunned', 1000);
                    shakeAmount = 25;
                    for(let i=0; i<15; i++) particles.push(new Particle(e.x, e.y, "cyan", "normal", "💥", 1.5));
                }, 40, false, false, false, true));
                floatTexts.push(new FloatText(p.x, p.y - 80, "看破！", "cyan"));
            } else {
                // 普通普攻
                projectiles.push(new Projectile(p.x, p.y, aimAngle, 18, "#87CEFA", 130 * p.buffs.atk, p, "➖", 1.2, 550));
            }
            p.cd.atk = CHAR_DATA[40].atkInt;
            return;
        }
	if (p.charIdx === 39) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            let rangeMult = p.ynUltTimer > 0 ? 1.3 : 1.0; 
            
            // 動態攻速計算
            let atkSpdMult = 1 + (p.ynShieldTimer > 0 ? 0.2 : 0) + (p.ynUltTimer > 0 ? 0.3 : 0);
            p.cd.atk = CHAR_DATA[39].atkInt / atkSpdMult;

            // 被動：點到為止 (無法終結，溢出補血)
            let applyPassiveDmg = (dmg) => {
                if (p.target.hp <= dmg && p.target.hp > 0) {
                    let excess = dmg - p.target.hp;
                    p.target.takeDamage(p.target.hp - 1, 39); 
                    p.heal(excess); 
                } else {
                    p.target.takeDamage(dmg, 39);
                }
            };

            if (p.ynEnhancedAtk > 0) {
                // 強化普攻：發射打橫橙色長方體，飛行 100px 後消失
                p.ynEnhancedAtk--;
                let range = 100 * rangeMult;
                
                // 運用 Projectile 類別搭配 ▬ emoji 實現打橫長方體
                projectiles.push(new Projectile(p.x, p.y, aimAngle, 20, "orange", 0, p, "▬", 2.5, range, (e) => {
                    applyPassiveDmg(150 * p.buffs.atk);
                    e.applyStatus('stunned', 500); // 暈眩 1 秒
                    p.cd.s1 = Math.max(0, p.cd.s1 - 2000); 
                    p.cd.s2 = Math.max(0, p.cd.s2 - 2000); 
                    p.cd.s3 = Math.max(0, p.cd.s3 - 2000);
                    shakeAmount = 10;
                }, 30, false, false, false, true)); // true 表示具備穿透性質，確保它能完整飛完
                
            } else {
                // 普通普攻
                let rectW = 150 * rangeMult;
                let rectH = 60 * rangeMult;
                p.activeWarning = { type: 'rect', l: rectW, h: rectH, angle: aimAngle, color: 'rgba(255, 165, 0, 0.4)' };
                
                setGameTimeout(() => {
                    p.activeWarning = null;
                    let vX = p.target.x - p.x; let vY = p.target.y - p.y;
                    let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                    let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                    
                    if (localX >= 0 && localX <= rectW && Math.abs(localY) <= rectH / 2 + p.target.radius) {
                        applyPassiveDmg(91 * p.buffs.atk);
                        p.cd.s1 = Math.max(0, p.cd.s1 - 1000); 
                        p.cd.s2 = Math.max(0, p.cd.s2 - 1000); 
                        p.cd.s3 = Math.max(0, p.cd.s3 - 1000);
                        shakeAmount = 5;
                    }
                }, 50);
            }
            return;
        }
	if (p.charIdx === 38) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            // 根據當前型態決定超短長方形的顏色
            let rectColor = p.docStance === 0 ? 'rgba(30, 58, 138, 0.6)' : 'rgba(46, 139, 87, 0.6)';
            let rectW = 120, rectH = 60; 
            
            p.activeWarning = { type: 'rect', l: rectW, h: rectH, angle: aimAngle, color: rectColor };
            
            setGameTimeout(() => {
                p.activeWarning = null;
                let vX = p.target.x - p.x; let vY = p.target.y - p.y;
                let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                
                if (localX >= 0 && localX <= rectW && Math.abs(localY) <= rectH / 2 + p.target.radius) {
                    p.target.takeDamage(110 * p.buffs.atk, 38);
                    
                    // 小幅度擊退
                    p.target.x += Math.cos(aimAngle) * 25; 
                    p.target.y += Math.sin(aimAngle) * 25;
                    
                    // 檢查是否有強化普攻 (切換型態或技能結束後獲得)
                    if (p.docEnhancedAtk) {
                        p.target.applyStatus('stunned', 1000); // 暈眩2秒
                        p.docEnhancedAtk = false; // 消耗掉強化
                        floatTexts.push(new FloatText(p.target.x, p.target.y - 80, "暈眩！", "white"));
                    }
                    shakeAmount = 5;
                }
            }, 50);
            p.cd.atk = CHAR_DATA[38].atkInt;
            return;
        }
	if (p.charIdx === 37) {
            p.activeWarning = { type:'circle', r: 100, color:'rgba(128,128,128,0.5)' };
            setGameTimeout(() => {
                p.activeWarning = null;
                
                // 【修復重點】：全面改用 p.target 與純數學 Math.hypot 計算，絕對精準防呆
                let d = Math.hypot(p.x - p.target.x, p.y - p.target.y);
                if(d <= 100 + p.target.radius) {
                    let dmg = 60 * p.buffs.atk;
                    if (p.tlS2Timer > 0 && !p.target.isUntouchable) { 
                        // 真傷：無視護盾與防禦直接扣血
                        p.target.trueDamage(dmg)
                        if(p.target.hp <= 0) { p.target.hp = 1; p.target.takeDamage(9999, 37); }
                    } else if (p.tlS2Timer <= 0) {
                        p.target.takeDamage(dmg, 37);
                    }
                    shakeAmount = 3;
                }
                
                for(let i=0; i<15; i++) particles.push(new Particle(p.x + (Math.random()-0.5)*100, p.y + (Math.random()-0.5)*100, "gray", "normal", "🌪️", 0.8));
            }, 50);
            p.cd.atk = CHAR_DATA[37].atkInt;
            return;
        }
	if (p.charIdx === 36) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            p.activeWarning = { type:'sector', r: 220, ap: Math.PI/2, color: 'rgba(0, 255, 0, 0.4)' };
            
            setGameTimeout(() => {
                p.activeWarning = null;
                let distToEnemy = Math.hypot(p.target.x - p.x, p.target.y - p.y);
                let diff = Math.abs(Math.atan2(p.target.y - p.y, p.target.x - p.x) - p.angle);
                if (diff > Math.PI) diff = 2 * Math.PI - diff;
                
                if (distToEnemy < 220 + p.target.radius && diff < Math.PI/4) {
                    p.target.takeDamage(85 * p.buffs.atk, 36);
                    shakeAmount = 5;
                }
            }, 100); 
            
            let finalAtkInt = CHAR_DATA[36].atkInt;
            if (p.lpRetrieveTimer > 0) finalAtkInt *= 0.85;
            p.cd.atk = finalAtkInt;
            return;
        }
	if (p.charIdx === 35) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            // h: 4 呈現超細線條，顏色為淺螢光綠
            p.activeWarning = { type: 'rect', l: 400, h: 4, angle: aimAngle, color: 'rgba(152, 251, 152, 0.8)' };
            
            setGameTimeout(() => {
                p.activeWarning = null;
                let vX = p.target.x - p.x; let vY = p.target.y - p.y;
                let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                
                if (localX >= 0 && localX <= 400 && Math.abs(localY) <= 10 + p.target.radius) {
                    let dmg = 100 * p.buffs.atk * (p.clovisPassiveDamageBuff ? 1.3 : 1.0);
                    p.target.takeDamage(dmg, 35);
                    shakeAmount = 3;
                }
            }, 50); // 瞬間傷害
            p.cd.atk = CHAR_DATA[35].atkInt;
            return;
        }

	if (p.charIdx === 34) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            let rectW = 160, rectH = 65;
            p.activeWarning = { type: 'rect', l: rectW, h: rectH, angle: aimAngle, color: 'rgba(46, 204, 113, 0.4)' };
            
            setGameTimeout(() => {
                p.activeWarning = null;
                let vX = p.target.x - p.x; let vY = p.target.y - p.y;
                let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                
                if (localX >= 0 && localX <= rectW && Math.abs(localY) <= rectH / 2 + p.target.radius) {
                    p.target.takeDamage(105 * p.buffs.atk, 34);
                    // 小額擊退 (強制位移)
                    p.target.x += Math.cos(aimAngle) * 20; 
                    p.target.y += Math.sin(aimAngle) * 20;
                    shakeAmount = 5;
                }
            }, 100);
            p.cd.atk = CHAR_DATA[34].atkInt;
            return;
        }

	if (p.charIdx === 33) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            // 超細長扇形
            p.activeWarning = { type: 'sector', r: 350, ap: Math.PI/6, color: 'rgba(128,128,128,0.5)' };
            
            setGameTimeout(() => {
                p.activeWarning = null;
                let dist = Math.hypot(p.target.x - p.x, p.target.y - p.y);
                let diff = Math.abs(Math.atan2(p.target.y - p.y, p.target.x - p.x) - p.angle);
                if (diff > Math.PI) diff = 2 * Math.PI - diff;
                
                if (dist < 350 + p.target.radius && diff < Math.PI/12) {
                    p.target.takeDamage(200 * p.buffs.atk, 33);
                    
                    // 命中敵人 50% 機率獲得碎片
                    if (Math.random() < 0.55 && p.mimPieces < 5) {
                        p.mimPieces++;
                        floatTexts.push(new FloatText(p.x, p.y - 80, "+🧩", "purple"));
                    }
                    
                    // 互換位置機制 (如果二技能嘲諷中)
                    if (p.mimS2TauntActive && p.target.status.taunted > 0) {
                        let tx = p.target.x, ty = p.target.y;
                        p.target.x = p.x; p.target.y = p.y;
                        p.x = tx; p.y = ty;
                        p.target.status.taunted = 0; // 取消嘲諷
                        p.mimS2TauntActive = false;
                        floatTexts.push(new FloatText(p.x, p.y - 80, "位置互換！", "silver"));
                        shakeAmount = 15;
                    }
                }
            }, 100);
            p.cd.atk = CHAR_DATA[33].atkInt;
            return;
        }

	if (p.charIdx === 32) {
            let aimAngle = Math.atan2(p.target.y - p.y, p.target.x - p.x);
            let rectW = 180, rectH = 80;
            p.activeWarning = { type: 'rect', l: rectW, h: rectH, angle: aimAngle, color: 'rgba(0,0,255,0.4)' };
            
            setGameTimeout(() => {
                p.activeWarning = null;
                let vX = p.target.x - p.x; let vY = p.target.y - p.y;
                let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                
                if (localX >= 0 && localX <= rectW && Math.abs(localY) <= rectH / 2 + p.target.radius) {
                    p.target.takeDamage(95 * p.buffs.atk, 32);
                    // 小幅度擊退強制位移
                    p.target.x += Math.cos(aimAngle) * 20; 
                    p.target.y += Math.sin(aimAngle) * 20;
                    shakeAmount = 5;
                }
            }, 100);
            p.cd.atk = CHAR_DATA[32].atkInt;
            return;
        }

        if (p.charIdx === 31) {
            let isEnhanced = p.yhUltEnAtkCount > 0 || p.yhS1EnhancedReady;
            let isFromUlt = p.yhUltEnAtkCount > 0;
            let rangeMult = p.yhUltTimer > 0 ? 1.3 : 1.0; // 大招期間範圍增加 30%
            
            if (isEnhanced) {
                // 【強化普攻】：向搖桿方向快速位移一大段距離
                const joy = p.id === 1 ? p1Touch : p2Touch;
                let aimAngle = (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) ? Math.atan2(joy.joyY, joy.joyX) : p.angle;
                p.angle = aimAngle;
                
                // 消耗強化次數
                if (isFromUlt) p.yhUltEnAtkCount--;
                else p.yhS1EnhancedReady = false;
                
                p.isCasting = true;
                p.activeWarning = { type: 'rect', l: 300, h: 80, color: 'rgba(128,128,128,0.4)' }; // 預警
                
                let tx = p.x + Math.cos(aimAngle) * 300;
                let ty = p.y + Math.sin(aimAngle) * 300;
                let hasHit = false; // 沿途最多造成一次傷害
                
                let sInt = setGameInterval(() => {
                    p.x += (tx - p.x) * 0.2;
                    p.y += (ty - p.y) * 0.2;
                    // 造成 160 傷害
                    if (!hasHit && dist(p, p.target) < 60 + p.target.radius) {
                        hasHit = true;
                        p.target.takeDamage(170 * p.buffs.atk, 31);
                        if (isFromUlt) p.heal(90); // 擊中額外回血 100
                    }
                }, 16);
                
                setGameTimeout(() => {
                    clearInterval(sInt);
                    p.isCasting = false;
                    p.activeWarning = null;
                    // 落點留下煙霧範圍
                    p.yhSmokes.push({ x: p.x, y: p.y, r: 120 * rangeMult, timer: 5000, type: 'S1_Enhance' });
                }, 150);
                p.cd.atk = 500;
                
            } else {
                // 【普通普攻】：小型灰色長方形範圍
                let atkAngle = p.angle; // 鎖定目前面向
                let rectW = 180 * rangeMult;
                let rectH = 70 * rangeMult;

                p.activeWarning = { type: 'rect', l: rectW, h: rectH, color: 'rgba(128,128,128,0.4)' };

                setGameTimeout(() => {
                    let vX = p.target.x - p.x; let vY = p.target.y - p.y;
                    let localX = vX * Math.cos(-p.angle) - vY * Math.sin(-p.angle);
                    let localY = vX * Math.sin(-p.angle) + vY * Math.cos(-p.angle);
                    
                    if (localX >= 0 && localX <= rectW && Math.abs(localY) <= rectH / 2 + p.target.radius) {
                        p.target.takeDamage(105 * p.buffs.atk, 31);
                    }

                    // 爆發出 50 個 🌫️ emoji
                    for (let i = 0; i < 50; i++) {
                        let randX = Math.random() * rectW;
                        let randY = (Math.random() - 0.5) * rectH;
                        let particleX = p.x + randX * Math.cos(p.angle) - randY * Math.sin(p.angle);
                        let particleY = p.y + randX * Math.sin(p.angle) + randY * Math.cos(p.angle);
                        particles.push(new Particle(particleX, particleY, "gray", "normal", "🌫️", 0.7, 0.8));
                    }
                    p.activeWarning = null;
                }, 100);
                p.cd.atk = 500;
            }
            return;
        }

	if (p.charIdx === 30) {
            let hitTarget = null;
            // 被動判斷：如果身上有連結敵人，直接無視距離鎖定他
            if (p.chainLinkTarget) {
                hitTarget = p.chainLinkTarget;
            } else {
                // 否則進行一般扇形判定
                p.activeWarning = { type:'sector', r: 180, ap: Math.PI/2, color: 'rgba(128,128,128,0.5)' };
                let distance = Math.hypot(p.target.x - p.x, p.target.y - p.y);
                if (distance < 180 + p.target.radius) {
                    let diff = Math.abs(Math.atan2(p.target.y - p.y, p.target.x - p.x) - p.angle); 
                    if(diff > Math.PI) diff = 2*Math.PI - diff;
                    if(diff < Math.PI/4) hitTarget = p.target;
                }
            }

            // 爆出100個 ⛓️‍💥 特效並造成傷害
            if (hitTarget) {
                hitTarget.takeDamage(150 * p.buffs.atk, 30);
                for(let i=0; i<100; i++) {
                    particles.push(new Particle(hitTarget.x, hitTarget.y, "white", "normal", "⛓️‍💥", 1.0, 1, 8));
                }
            }
            
            setGameTimeout(() => { p.activeWarning = null; }, 150);
            p.cd.atk = 1000;
            return;
        }


        if (p.charIdx === 29) {
            p.activeWarning = { type:'sector', r: 150, ap: Math.PI/2, color: 'rgba(200,200,200,0.5)' };

            // 將揮刀邏輯打包，確保穩定執行
            const doWindSlash = () => {
                for(let i=0; i<25; i++) {
                    let spread = (Math.random() - 0.5) * (Math.PI/2);
                    particles.push(new Particle(p.x, p.y, "white", "normal", "🌀", 0.5, 1, 8, p.angle + spread));
                }
                // 修復距離判斷與目標抓取
                let distance = Math.hypot(p.target.x - p.x, p.target.y - p.y);
                if(distance < 150 + p.target.radius) {
                    let diff = Math.abs(Math.atan2(p.target.y - p.y, p.target.x - p.x) - p.angle); 
                    if(diff > Math.PI) diff = 2*Math.PI - diff;
                    if(diff < Math.PI/4) {
                        p.target.takeDamage(69 * p.buffs.atk, 29);
                        p.cd.s1 = Math.max(0, p.cd.s1 - 500); p.cd.s2 = Math.max(0, p.cd.s2 - 500); p.cd.s3 = Math.max(0, p.cd.s3 - 1000);
                    }
                }
            };

            doWindSlash(); // 第一次揮刀
            setGameTimeout(() => {
                doWindSlash(); // 150毫秒後第二次揮刀
                p.activeWarning = null;
            }, 150);

            p.cd.atk = 600;
            return;
        }

        if (p.charIdx === 28) {
            p.wenBasicAim = true
        if (p.wenAiming) {
            let dmg = 250* 2;
            if (p.wenS1Buff) { dmg *= 1.4; p.wenS1Buff = false; }
            let isTrueDmg = p.wenS3Buff;
            if (p.wenS3Buff) { dmg *= 1.4; p.wenS3Buff = false; }
            
            p.activeWarning = { type:'rect', l: 1500, h: 20, color: 'rgba(255, 215, 0, 0.8)' };
            setGameTimeout(() => { p.activeWarning = null; }, 100);
            
            let vX = p.target.x - p.x; let vY = p.target.y - p.y;
            let localX = vX * Math.cos(-p.angle) - vY * Math.sin(-p.angle);
            let localY = vX * Math.sin(-p.angle) + vY * Math.cos(-p.angle);
            
            if (localX >= 0 && localX <= 1500 && Math.abs(localY) <= 10 + p.target.radius) {
                if (isTrueDmg) {
                    let finalDmg = dmg;
                    if(p.target.wounds > 0) finalDmg *= 1.2;
                    p.target.trueDamage(finalDmg)
                    if(p.target.shield > 0) p.target.shield = Math.max(0, p.target.shield - finalDmg);
                    if(p.target.hp <= 0) {
                        p.target.hp = 1;
                        p.target.takeDamage(9999, 28);
                        p.wenBasicAim = false
                    } else {
                        shakeAmount = 25;
                        p.wenBasicAim = false
                    }
                } else {
                    p.target.takeDamage(dmg, 28);
                    p.cd.s2 = 10000
                    p.wenBasicAim = false
                }
                for(let i=0; i<15; i++) particles.push(new Particle(p.target.x, p.target.y, "gold", "normal", "🪶", 1.5));
                shakeAmount = Math.max(shakeAmount, 25);
            }
            p.wenAiming = false; 
            p.buffs.slow = 1
            p.cd.atk = 1000
        } else {
            p.cd.atk = 1000
            floatTexts.push(new FloatText(p.target.x, p.target.y, "🎯", "red"));
            let isStat = p.wenStationary;
            let currentS1Buff = p.wenS1Buff;
            p.wenS1Buff = false; 
            
            setGameTimeout(() => {
                let dmg = 190;
                if (currentS1Buff) dmg *= 1.4;
                let projSpeed = isStat ? 45 : 25; 
                let proj = new Projectile(p.x, p.y, p.angle, projSpeed, "gold", dmg, p, "", 1.0, null, (e) => {
                    for(let i=0; i<5; i++) particles.push(new Particle(e.x, e.y, "white", "normal", "🪶", 1.2));
                    if (isStat) {
                        e.applyStatus('slow', 2000);
                        p.cd.atk = 300
                        e.buffs.slow = Math.min(e.buffs.slow, 0.8);
                    }
                }, 20, false, false, false, false);
                proj.isWenNormal = true;
                projectiles.push(proj)
                p.wenBasicAim = false
            }, 500);
        }
        return;
    }

        // Constance (27) Atk Logic
        if (p.charIdx === 27) {
            if (p.hp < 1000) {
                floatTexts.push(new FloatText(p.x, p.y-80, "血量過低", "red"));
                p.cd.atk = 0; return;
            }
            p.hp = Math.max(1, p.hp - 100);
            floatTexts.push(new FloatText(p.x, p.y-50, "-100", "#ff4d4d"));
            
            p.activeWarning = { type:'circle', r: 150, color: 'rgba(255,105,180,0.5)' };
            setGameTimeout(() => {
                p.activeWarning = null;
                const enemy = p.target;
                if (dist(p, enemy) < 150) {
                    let dmg = 120 * p.buffs.atk;
                    if (p.hp < 1500) dmg *= 1.2; // 被動：暫避鋒芒增傷
                    if (p.consS3Active) dmg *= 1.5; // 大絕增傷
                    enemy.takeDamage(dmg, 27);
                    shakeAmount = 10;
                }
            }, 50);
            p.cd.atk = CHAR_DATA[p.charIdx].atkInt;
            return;
        }
        
        p.cd.atk = CHAR_DATA[p.charIdx].atkInt; if (p.charIdx === 5 && p.isJimingUlt) p.cd.atk = 480;
        if (p.charIdx === 6 && p.commanderMode) p.cd.atk = 800; 
        const enemy = p.target;
        if(p.charIdx === 25) { projectiles.push(new Projectile(p.x, p.y, p.angle, 15, "purple", 100 * p.buffs.atk, p, "🧠", 1.0, 500, (e) => { p.addJsStack(); })); return; }
        else if(p.charIdx === 26) {
            p.angle = Math.atan2(enemy.y - p.y, enemy.x - p.x); // 修復：普攻施放瞬間，強制將攻擊角度鎖定為敵人當前位置
            let r = p.yushanEnhanced ? 260 : 200; 
            p.activeWarning = { type: 'sector', r: r, ap: Math.PI * 0.8, color: 'rgba(0, 255, 0, 0.4)' };
            setGameTimeout(() => {
                if (dist(p, enemy) < r) {
                    let ang = Math.atan2(enemy.y - p.y, enemy.x - p.x);
                    let diff = Math.abs(ang - p.angle);
                    if (diff > Math.PI) diff = 2 * Math.PI - diff;
                    if (diff < Math.PI * 0.4) {
                        let dmg = 110 * p.buffs.atk;
                        let act = enemy.takeDamage(dmg, 26);
                        if (p.yushanEnhanced) p.heal((act.hpDmg + act.shieldDmg) * 0.2);
                        
                        let inS3 = false;
                        p.plantZones.forEach(z => { if(z.type === 's3' && dist(p, z) < z.r*(p.yushanEnhanced?1.4:1.0)) inS3 = true; });
                        if (inS3 && Math.random() < 0.4) {
                            enemy.applyStatus('bound', 1000);
                        }
                        shakeAmount = 10;
                    }
                }
                p.activeWarning = null;
            }, 100);
            p.cd.atk = p.yushanEnhanced ? 950 : 1000;
            return;
        }
        else if(p.charIdx === 9) { projectiles.push(new Projectile(p.x, p.y, p.angle, 15, "gray", 102, p, "😂", 1.0, 320, null, 20, false, false, false, true)); if(p.bokeClone) p.heal(50); if (p.shiliLifelineActive) p.heal(85 * 0.8); return; }
        else if(p.charIdx === 20) {if(p.holdBall == false){
            projectiles.push(new Projectile(p.x, p.y, p.angle, 15, "gray", 0, p, "🦶", 1.0, 120, null, 20, false, false, false, true));p.activeWarning = { type:'sector', r: 120, ap: Math.PI/2, color: 'rgba(0,0,255,0.5)' }; setGameTimeout(() => { p.activeWarning = null; if(dist(p, enemy) < 120) { let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); let diff = Math.abs(ang - p.angle); if(diff > Math.PI) diff = 2*Math.PI - diff; if(diff < Math.PI/4) {p.target.takeDamage(80 * p.jLauBuff); } }  p.cd.atk = 1200 - (p.jlauPerformance * 200);}, 50);
        } else {p.activeWarning = { type:'rect', l: 285, h: 40, color:'white'}; setGameTimeout(() => { if(dist(p, enemy) < 280) { enemy.takeDamage(99, 1); shakeAmount=5;} p.activeWarning = null; }, 50); p.cd.atk = 1200 - (p.jlauPerformance * 200);}}
        if(p.charIdx === 10) { p.applyStatus('superArmor', 500); const joy = p.id===1?p1Touch:p2Touch; let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; p.activeWarning = { type:'rect', l: 150, h: 60 }; p.hasHitDash = false; let damageMultiplier = 1 + (p.capacity/500)*0.05; let dashTime = 0; let dashInt = setGameInterval(() => { p.x += Math.cos(aimAngle)*15; p.y += Math.sin(aimAngle)*15; if(!p.hasHitDash && dist(p, enemy) < 80) { enemy.takeDamage(150 * damageMultiplier, 10); p.hasHitDash = true; if (p.shiliLifelineActive) p.heal(150 * damageMultiplier * 0.8); } dashTime++; if(dashTime > 8) { clearInterval(dashInt); p.activeWarning = null; } }, 16); return; }
        if(p.charIdx === 11) { for(let i=-1; i<=1; i++) projectiles.push(new Projectile(p.x, p.y, p.angle + i*0.2, 12, "orange", 50, p, "🔥", 1.0, 300, null, 20, false, false, false, true)); if (p.shiliLifelineActive) p.heal(78 * 0.8); p.marsFireZones.push({x: p.x + Math.cos(p.angle)*50, y: p.y + Math.sin(p.angle)*50, timer: 100}); return; }
        // Nicholas Basic
        if (p.charIdx === 12) { 
             p.activeWarning = { type:'sector', r: 150, ap: Math.PI/2, color: 'gray' }; 
             setGameTimeout(() => {
                 p.activeWarning = null;
                 if(dist(p, enemy) < 150) { 
                     let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x);
                     let diff = Math.abs(ang - p.angle); if(diff > Math.PI) diff = 2*Math.PI - diff;
                     if(diff < Math.PI/4) {
                         enemy.takeDamage(150, 12); 
                         // Knockback
                         enemy.x += Math.cos(ang) * 40; enemy.y += Math.sin(ang) * 40;
                     }
                 }
             }, 100);
             return;
        }
        // JingCha Basic
        if (p.charIdx === 13) {
             p.activeWarning = { type:'rect', l: 300, h: 20, color: 'blue' };
             setGameTimeout(() => { p.activeWarning = null; projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "blue", 130 * p.buffs.atk, p, "", 1.0, 300)); }, 50);
             return;
        }

        if(p.charIdx === 17){
            let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x);
            p.activeWarning = { type:'rect', l: 275, h: 35, color:'pink'};setGameTimeout(() => { p.knockStatus = true; if(dist(p, enemy) < 270) { enemy.takeDamage(90, 1); shakeAmount=5; if(p.shiliLifelineActive) p.heal(100*0.8); } p.activeWarning = null; }, 100);setGameTimeout(() => {p.knockStatus = false; if(dist(p, enemy) < 180){enemy.x += Math.cos(ang) * 75; enemy.y += Math.sin(ang) * -45;shakeAmount = 30;}},500)}

        if(p.charIdx === 5) { 
            let range = 300; 
            let w = p.isJimingUlt ? Math.PI/5 : Math.PI/6; 
            p.activeWarning = { 
                type:'sector', r: range, ap: w, color: 'rgba(255,255,0,0.5)' 
            };
            setGameTimeout(() => { 
                p.activeWarning = null; 
                if (dist(p, enemy) < range) { 
                    let a = Math.atan2(enemy.y - p.y, enemy.x - p.x), diff = Math.abs(a - p.angle); 
                    if(diff > Math.PI) diff = Math.PI*2 - diff; 
                    if(diff < w/2) { 
                        let dmg = 66 * p.buffs.atk * (p.isJimingUlt ? 1.2 : 1.0); 
                        let act = enemy.takeDamage(dmg, 5); 
                        p.heal(17); 
                        if(p.isJimingUlt) { 
                            p.heal(5); 
                            enemy.applyStatus('slow', 3000);
                            enemy.buffs.slow = 0.2; 
                            p.jimingTotalDmg += act.hpDmg + act.shieldDmg; 
                            let ka = Math.atan2(enemy.y-p.y, enemy.x-p.x); 
                            enemy.x+=Math.cos(ka)*48; enemy.y+=Math.sin(ka)*48;
                        } 
                        for(let i=0; i<15; i++) particles.push(new Particle(enemy.x, enemy.y, "yellow", "normal", "🎵", 1.0, 1.0)); if(p.shiliLifelineActive) p.heal(dmg * 0.8); 
        
                    } 
                    
                } 
                
            }, 100); 
        }
        else if(p.charIdx === 22){p.activeWarning = { type:'sector', r: 110, ap: Math.PI/2, color: 'red' }; setGameTimeout(() => { p.activeWarning = null; if(dist(p, enemy) < 110) { let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); let diff = Math.abs(ang - p.angle); if(diff > Math.PI) diff = 2*Math.PI - diff; if(diff < Math.PI/4) {p.target.takeDamage(180); } } }, 50);}
        else if(p.charIdx === 4) { 
            if(p.enhancedAtk) { 
                const joy = p.id===1?p1Touch:p2Touch; 
                if(Math.abs(joy.joyX) < 0.1 && Math.abs(joy.joyY) < 0.1) { 
                    floatTexts.push(new FloatText(p.x, p.y-80, "無法使用", "gray")); 
                    p.cd.atk = 0; return; 
                    
                } 
                
            } 
            let aimAngle = p.angle; 
            const joy = p.id===1?p1Touch:p2Touch; 
            if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); 
            if (p.enhancedAtk) { 
                p.isCasting = true; p.angle = aimAngle; 
                p.activeWarning = { 
                    type:'rect', l: 176, h: 70, color: 'rgba(0,191,255,0.5)'
                }; 
                let dashSpeed = 176 / 150 * 16; 
                let dashInt = setGameInterval(() => { 
                    p.x += Math.cos(aimAngle)*dashSpeed; p.y += Math.sin(aimAngle)*dashSpeed; 
                }, 16); 
                setGameTimeout(() => { 
                    clearInterval(dashInt); 
                    p.isCasting = false; 
                    p.activeWarning = null; 
                    let dmg = 99; 
                    let cr = p.calculateCrit(dmg); 
                    let vX = enemy.x - (p.x - Math.cos(aimAngle)*176), vY = enemy.y - (p.y - Math.sin(aimAngle)*176); 
                    let lX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle), lY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle); 
                    if (lX >= 0 && lX <= 176 && Math.abs(lY) <= 70 + enemy.radius) {
                        p.cd.s2 = 0;
                        p.heal(50); enemy.takeDamage(cr.damage, 4, cr.isCrit); 
                        p.cd.s3 = Math.max(0, p.cd.s3 - 500); for(let i=0; i<10; i++) 
                        particles.push(new Particle(enemy.x, enemy.y, "cyan", "normal", "🩵", 1.0, 1.0)); 
                        p.addCombo(); 
                        if(p.shiliLifelineActive) p.heal(cr.damage*0.8); 
                    } 
                    p.critStacks = 0; 
                    p.enhancedAtk = false; 
                    document.getElementById(`p${p.id}-btn-atk`).classList.remove('special-active');
                }, 150);
            } else { 
                p.activeWarning = {
                type:'rect', l: 150, h: 40, color: 'rgba(0,191,255,0.5)' 
                    
                }; 
                setGameTimeout(() => { 
                    let dmg = 21; 
                    let cr = p.calculateCrit(dmg); 
                    if(dist(p, enemy) < 150) { 
                        enemy.takeDamage(cr.damage, 4, cr.isCrit); 
                        if(p.shiliLifelineActive) p.heal(cr.damage*0.8); 
                    } 
                    p.critStacks = 0; 
                    p.activeWarning = null; 
                }, 100);
            }
        }
        else if(p.charIdx === 0) { let r = p.enhancedAtk ? 178.5 : 118; p.activeWarning = { type:'sector', r: r, ap: Math.PI*0.9, color: 'rgba(255, 0, 255, 0.6)' }; setGameTimeout(() => { if(dist(p, enemy) < r) { let dmg = (p.enhancedAtk ? 220 : 130) * p.buffs.atk; let act = enemy.takeDamage(dmg, 0); p.heal((act.hpDmg + act.shieldDmg) * 0.9); shakeAmount=5; floatTexts.push(new FloatText(p.x, p.y-80, "+HP", "magenta")); if(p.shiliLifelineActive) p.heal(dmg*0.8); } p.enhancedAtk = false; p.activeWarning = null; document.getElementById(`p${p.id}-btn-atk`).classList.remove('special-active'); }, 150); }
        else if(p.charIdx === 1) { p.activeWarning = { type:'rect', l: 180, h: 60}; setGameTimeout(() => { if(dist(p, enemy) < 180) { enemy.takeDamage(100 * p.buffs.atk, 1); p.flame += 2; shakeAmount=5; if(p.shiliLifelineActive) p.heal(100*0.8); } p.activeWarning = null; }, 100); }
        else if(p.charIdx === 21){ if(p.divineEnh < 1){p.activeWarning = { type:'rect', l: 100, h: 60, color: 'yellow'}; setGameTimeout(() => { if(dist(p, enemy) < 100) {for(let i=0; i<15; i++) particles.push(new Particle(p.target.x, p.target.y, "orange", "normal", "☀️", 10.0)); enemy.takeDamage(30 * p.divineAtk , 1); shakeAmount=5; if(p.shiliLifelineActive) p.heal(60*0.8); if(p.divineSpd < 0.65){p.divineSpd += 0.01; p.speed = 5;};if(p.divineAtk < 1.65){p.divineAtk += 0.03;}} p.activeWarning = null; }, 100); } else {if(!Math.abs(joy.joyX) < 0.1 && !Math.abs(joy.joyY) < 0.1){p.cd.s1 -= 500; p.cd.s2 -= 500; p.cd.s3 -= 500; p.divineDash = true; p.activeWarning = { type:'rect', l: 120, h: 60, color: 'red'}; setGameTimeout(() => { if(dist(p, enemy) < 120) {for(let i=0; i<15; i++) particles.push(new Particle(p.target.x, p.target.y, "orange", "normal", "🌟", 10.0)); if(enemy.status.glitter > 0){enemy.takeDamage((65 * p.divineAtk) + (p.maxHp - p.hp) * 0.025 , 1);}else{enemy.takeDamage(65 * p.divineAtk , 1);} if(enemy.status.glitter > 0){p.heal(70 + (p.maxHp - p.hp)* 0.02)}else{p.heal(70)}; shakeAmount=5; if(p.shiliLifelineActive) p.heal(90*0.8); if(p.divineSpd < 65){p.divineSpd += 1; p.speed = 5;};if(p.divineAtk < 1.65){p.divineAtk += 0.01;}} p.activeWarning = null; p.cd.atk = 100; p.divineEnh -= 1;}, 100);let aimAngle = p.angle; if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; let tx = p.x + Math.cos(aimAngle)*150, ty = p.y + Math.sin(aimAngle)*150; let sInt = setGameInterval(() => { p.x += (tx - p.x)*0.2; p.y += (ty - p.y)*0.2; }, 16); setGameTimeout(() => {clearInterval(sInt);p.divineDash = false}, 150);}else{p.cd.atk = 0; floatTexts.push(new FloatText(p.x, p.y-80, "無法使用", "gray"));}}}
        else if(p.charIdx === 2) { projectiles.push(new Projectile(p.x, p.y, p.angle, 35, "yellow", 120 * p.buffs.atk, p, "☀️", 1.05, null, null, 5)); if(p.shiliLifelineActive) p.heal(156*0.8); }
        else if(p.charIdx === 3) { p.activeWarning = { type:'rect', l: 140, h: 50 }; setGameTimeout(() => { if(dist(p, enemy) < 140) {if(p.isRageEnh == false){enemy.takeDamage(120 * p.buffs.atk, 3); shakeAmount=5; if(p.shiliLifelineActive) p.heal(145*0.8); } else { if(p.target.hp * 0.08 >= 120){enemy.takeDamage((p.target.hp * 0.08) * p.buffs.atk, 3); shakeAmount=5; if(p.shiliLifelineActive) p.heal(145*0.8); } else { enemy.takeDamage(120 * p.buffs.atk, 3); shakeAmount=5; if(p.shiliLifelineActive) p.heal(145*0.8); }}} p.activeWarning = null; }, 100); }
        else if(p.charIdx === 7) { p.activeWarning = { type:'sector', r: 180, ap: Math.PI/2, color: 'rgba(0,0,255,0.5)' }; setGameTimeout(() => { p.activeWarning = null; if(dist(p, enemy) < 180) { let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); let diff = Math.abs(ang - p.angle); if(diff > Math.PI) diff = 2*Math.PI - diff; if(diff < Math.PI/4) { let dmg = 170 * (p.micahEnhanced ? 1.3 : 1.0); enemy.takeDamage(dmg, 7); if(p.shiliLifelineActive) p.heal(dmg*0.8); } }  }, 200); }
        else if(p.charIdx === 8) { if(enemy.wounds > 0) { enemy.wounds--; p.heal(100); } p.activeWarning = { type:'sector', r: 180, ap: Math.PI/3, color: 'rgba(139,0,0,0.6)' }; setGameTimeout(() => { p.activeWarning = null; if(dist(p, enemy) < 180) { enemy.takeDamage(130, 8); if(Math.random()<0.5) { enemy.wounds = (enemy.wounds||0)+1; enemy.woundTimer = 10000; } if(p.shiliLifelineActive) p.heal(150*0.8); } }, 100); }
        else if(p.charIdx === 15) { 
             if(p.stoneEnAtk == false) {
             if(p.stoneAtkStore < 3) {p.activeWarning = { type:'rect', l: 150, h: 60, color:'gray'}; setGameTimeout(() => { if(dist(p, enemy) < 150) {p.addShield(46);p.stoneAtkStore += 1;enemy.takeDamage(107 , 1); shakeAmount=5; if(p.shiliLifelineActive) p.heal(100*0.8); for(let i=0; i<12; i++) particles.push(new Particle(p.target.x, p.target.y, "orange", "normal", "🪨", 10.0)); } p.activeWarning = null;}, 100); }
             else if(p.stoneAtkStore == 3) {p.activeWarning = { type:'rect', l: 150, h: 60, color:'gray'}; setGameTimeout(() => { if(dist(p, enemy) < 150) {p.addShield(46);enemy.takeDamage(107 , 1); shakeAmount= 20;p.stoneAtkStore =0; if(p.shiliLifelineActive) p.heal(100*0.8);p.target.applyStatus("stunned", 300);for(let i=0; i<12; i++) particles.push(new Particle(p.target.x, p.target.y, "orange", "normal", "🪨", 10.0)); } p.activeWarning = null;}, 100);}
             }
             else if(p.stoneEnAtk == true) {
             if(p.stoneAtkStore < 3) {p.activeWarning = { type:'rect', l: 150, h: 60, color:'gray'}; setGameTimeout(() => { if(dist(p, enemy) < 150) {p.addShield(46);p.stoneAtkStore += 1;enemy.takeDamage(67 , 1);p.target.applyStatus("stunned", 300);shakeAmount=20; if(p.shiliLifelineActive) p.heal(100*0.8); for(let i=0; i<12; i++) particles.push(new Particle(p.target.x, p.target.y, "orange", "normal", "🪨", 10.0)); } p.activeWarning = null;p.stoneEnAtk = false;}, 100); }
             else if(p.stoneAtkStore == 3) {p.activeWarning = { type:'rect', l: 150, h: 60, color:'gray'}; setGameTimeout(() => { if(dist(p, enemy) < 150) {p.addShield(46);enemy.takeDamage(67 , 1); shakeAmount= 20;if(p.shiliLifelineActive) p.heal(100*0.8);p.target.applyStatus("stunned", 300);for(let i=0; i<12; i++) particles.push(new Particle(p.target.x, p.target.y, "orange", "normal", "🪨", 10.0)); } p.stoneEnAtk = false; p.activeWarning = null;}, 100);}
             }
            }

        if(p.charIdx === 14){ 
            if(p.forestAtk == false) {p.activeWarning = {type:'rect', l:175, h:60, color: 'green'}; p.atkTri = true; setGameTimeout(() => { if(dist(p, enemy) < 175) {enemy.takeDamage(20 * p.buffs.atk, 1); shakeAmount = 0}p.activeWarning = null; p.atkTri = false;}, 20 * p.buffs.atk); }
            else if(p.forestAtk == true) {p.buffs.speed = 1.6; projectiles.push(new Projectile(p.x, p.y, p.angle, 27, "orange", 100 * p.buffs.atk , p, "✳️", 1.2, null, null, 15, true, false, false, true)); p.forestAtk = false;}
            }
        if(p.charIdx === 18 && p.ammo >= 1){
            p.ammo -= 1
            const joy = p.id===1?p1Touch:p2Touch;
            let aimAngle = p.angle;
            p.commLockDir = aimAngle;
            p.hsMoveLock = true;
             if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX);
             p.angle = aimAngle; 
             let wave = 0;
             let wi = setGameInterval(() => {
                 wave++;
                 if(wave <= 7) {
                     projectiles.push(new Projectile(p.x, p.y, p.angle, 15, "gray", 50, p, "⚪", 0.7));
                 } 
                  if(wave == 8) {
                     p.hsMoveLock = false;
                     setGameTimeout(() => {if(p.ammo < 4){p.ammo += 1}}, 2800)
                } 
             }, 100);
             return;
             }
        
        else if (p.charIdx === 24){
            // 大技能狀態：普攻傷害提升 100% (即原本的 2 倍)
            let atkMulti = p.zhenUltTimer > 0 ? 2.0 : 1.0; 

            if(p.blood < 3){
                p.blood += 1;
                p.activeWarning = { type:'sector', r: 150, ap: Math.PI/1.5, color: 'rgba(255, 0, 0, 0.4)' }; 
                setGameTimeout(() => { 
                    p.activeWarning = null; 
                    if(dist(p, enemy) < 150) { 
                        let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); 
                        let diff = Math.abs(ang - p.angle); 
                        if(diff > Math.PI) diff = 2*Math.PI - diff; 
                        if(diff < Math.PI/3) {
                            p.target.takeDamage(50 * p.buffs.atk * atkMulti, 24);
                            p.heal(25); // 恢復25點血量
                            shakeAmount = 5; 
                        }
                    }
                }, 50);
            } else {
                p.blood = 0;
                p.zhenEnhTimer = 2000; // 觸發自身速度和傷害上升 25%，持續 2 秒
                floatTexts.push(new FloatText(p.x, p.y - 80, "獸性大發!", "red"));
                
                projectiles.push(new Projectile(p.x, p.y, p.angle, 25, "red", 100 * p.buffs.atk * atkMulti, p, "🩸", 1.5, 600, (e) => {
                    p.heal(50); // 吸血50點
                    p.cd.s1 = 0; p.cd.s2 = 0; // 刷新一二技能
                    floatTexts.push(new FloatText(p.x, p.y - 100, "技能刷新!", "green"));
                }, 20, false, false, false, true)); // 穿透效果
            }
            
            p.cd.atk = CHAR_DATA[24].atkInt * p.zhenAtkSpeedBuff; // 實裝動態攻速
            return;
        }

        else if (p.charIdx === 23){
          p.uniAim = true
          p.activeWarning = { type:'rect', l: 300, h: 30, color:'blue' };
          if(p.uniState < 3){
          if(dist(p, p.target) > 120){
          setGameTimeout(()=>{
          p.uniAim = true
          let aimAngle = p.angle;
          let tx = p.x + Math.cos(aimAngle) * 300, ty = p.y + Math.sin(aimAngle) * 300;
          p.activeWarning = { type:'circle', r:100, x: tx, y: ty, color: 'blue'};
            setGameTimeout(()=>{
              p.uniAim = false
              if(dist({x: tx, y: ty}, p.target) < 120){
                let sc = 1;
                let sk = setGameInterval(()=>{if(sc <= 50){sc++; p.target.x += (tx - p.target.x) * 0.1; p.target.y += (ty - p.target.y) * 0.1;}},10) 
                let es = setGameInterval(()=>{if(sc > 50){
                    if(p.uniState == 1 || p.uniState == 0){p.uniState = 1}
                    else if(p.uniState == 2){p.uniState = 1; p.cd.s1 = 0;}
                    p.target.takeDamage(300);p.activeWarning = null; clearInterval(sk);clearInterval(es)
                   }})
              } else {
                p.uniAim = false
                setGameTimeout(()=> p.activeWarning = null, 350)
              }
            },300)
          },350)
          } else {
            setGameTimeout(()=>{
              p.uniAim = false
          let tx = p.x, ty = p.y;
          let aimAngle = p.angle;
          aimAngle = Math.atan2(joy.joyY, joy.joyX); p.angle = aimAngle; let fx = p.x + Math.cos(aimAngle)*250, fy = p.y + Math.sin(aimAngle)*250; let sInt = setGameInterval(() => { p.x += (fx - p.x)*0.2; p.y += (fy - p.y)*0.2; }, 16); setGameTimeout(() => {clearInterval(sInt)}, 150);
          p.activeWarning = { type:'circle', r:100, x: tx, y: ty, color: 'blue'};
            setGameTimeout(()=>{
              if(dist({x: tx, y: ty}, p.target) < 100){
                let sc = 1;
                let sk = setGameInterval(()=>{if(sc <= 50){sc++; p.target.x += (tx - p.target.x) * 0.1; p.target.y += (ty - p.target.y) * 0.1;}},10) 
                let es = setGameInterval(()=>{if(sc > 50){
                    if(p.uniState == 1 || p.uniState == 0){p.uniState = 1}
                    else if(p.uniState == 2){p.uniState = 1; p.cd.s1 = 0;}
                    p.target.takeDamage(350);p.activeWarning = null; clearInterval(sk);clearInterval(es)
                   }})
              } else {
                setGameTimeout(()=> p.activeWarning = null, 350)
              }
            },300)
          },150)
          }
          } else if(p.uniState == 3){
            let aimAngle = p.angle;
            p.activeWarning = null;
            p.cd.atk = 0
            let tx = p.x + Math.cos(aimAngle) * 300, ty = p.y + Math.sin(aimAngle) * 300;
            p.sunClone = { x: tx, y: ty, life: 10000 };
            p.uniState = 0
            let ssl = dist(p.sunClone, enemy)
            let rssl = ssl / 200
            let pt = p.target
            if (rssl <= 0.05){
              let sc = 1;
              let vs = setGameInterval(()=> {sc++; pt.buffs.slow = 0.05},50)
              let svs = setGameInterval(()=>{if(sc >= 60){p.sunClone = null; pt.buffs.slow = 1; clearInterval(vs); clearInterval(svs)}},50)
            } else if (rssl > 0.05 && rssl < 0.8){
              let sc = 1;
              let vs = setGameInterval(()=> {sc++; pt.buffs.slow = rssl},50)
              let svs = setGameInterval(()=>{if(sc >= 60){p.sunClone = null; pt.buffs.slow = 1; clearInterval(vs); clearInterval(svs)}},50)
            } else if (rssl >= 0.8){
              let sc = 1;
              let vs = setGameInterval(()=> {sc++; pt.buffs.slow = 0.8},50)
              let svs = setGameInterval(()=>{if(sc >= 60){p.sunClone = null; pt.buffs.slow = 1; clearInterval(vs); clearInterval(svs)}},50)
            }
          }
        }

        else if(p.charIdx === 19 && p.soundAmount >= 10) { p.activeWarning = { type:'sector', r: 180, ap: Math.PI/1, color: "brown" }; setGameTimeout(() => { p.activeWarning = null; if(dist(p, enemy) < 180) { let ang = Math.atan2(enemy.y-p.y, enemy.x-p.x); let diff = Math.abs(ang - p.angle); if(diff > Math.PI) diff = 2*Math.PI - diff; if(diff < Math.PI/4) { let dmg = 170 * (p.micahEnhanced ? 1.3 : 1.0); enemy.takeDamage(199);  p.soundAmount -= 10; if(p.leoEnAtk >= 1){p.leoEnAtk -= 1; p.leoTimer = 0; enemy.x += Math.cos(ang) * 75; enemy.y += Math.sin(ang) * 75;
};if(p.shiliLifelineActive) p.heal(dmg*0.8); } }  }, 150); }


        if(p.charIdx === 16){
           p.activeWarning = { type:'rect', l: 150, h: 60, color:'rgba(2, 94, 0, 1)'}; setGameTimeout(() => { if(dist(p, enemy) < 150) { enemy.takeDamage(100, 1); p.target.applyStatus("disarmed", 0 + 50 * p.fightStacks);shakeAmount=5; if(p.shiliLifelineActive) p.heal(100*0.8); } p.activeWarning = null; }, 100); 
        }
      
        if(p.charIdx === 6){
     const joy = p.id===1?p1Touch:p2Touch;
             let aimAngle = p.angle;
             // Manual aim
             if (Math.abs(joy.joyX) > 0.1 || Math.abs(joy.joyY) > 0.1) aimAngle = Math.atan2(joy.joyY, joy.joyX);
             p.angle = aimAngle;
             p.commMoveLock = true;
             p.commLockDir = aimAngle; p.isCasting = true;
             
             if (p.superEnhancedAtk) {
                 // Super Enhanced Atk (from S2)
                 p.activeWarning = { type:'rect', l: 300, h: 150, color: 'rgba(75,0,130,0.8)' }; 
                 setGameTimeout(() => {
                     p.activeWarning = null; p.isCasting = false;
                     let vX = enemy.x - p.x; let vY = enemy.y - p.y;
                     let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                     let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                     if (localX >= 0 && localX <= 300 && Math.abs(localY) <= 75 + enemy.radius) {
                         let dmg = 200 * 1.5 * p.buffs.atk; 
                         dmg *= (1 + p.soldiers.length * 0.02);
                         dmg = Math.min(1500, dmg); 
                         
                         let act = enemy.takeDamage(dmg, 6);
                         p.heal((act.hpDmg + act.shieldDmg) * 0.6); // 60% Lifesteal
                         enemy.applyStatus('slow', 1000); enemy.buffs.slow = 0.4; // 20% slow
                         
                         p.superEnhancedAtk = false;
                         particles.push(new Particle(enemy.x, enemy.y, "purple", "normal", "💀", 2.0));
                     }
                 }, 50); // Instant
             } else {
                 // Normal Atk
                 p.activeWarning = { type:'rect', l: 350, h: 150, color: 'rgba(128,0,128,0.6)' }; 
                 p.commMoveLock = true; 
                 setGameTimeout(() => {
                     p.activeWarning = null; p.commMoveLock = false; p.isCasting = false;
                     let vX = enemy.x - p.x; let vY = enemy.y - p.y;
                     let localX = vX * Math.cos(-aimAngle) - vY * Math.sin(-aimAngle);
                     let localY = vX * Math.sin(-aimAngle) + vY * Math.cos(-aimAngle);
                     if (localX >= 0 && localX <= 300 && Math.abs(localY) <= 75 + enemy.radius) {
                          let dmg = 130 * p.buffs.atk * (1 + (p.commanderMode?p.soldiers.length*0.02:0));
                          dmg = Math.min(1000, dmg);
                          let act = enemy.takeDamage(dmg, 6);
                          p.heal((act.hpDmg + act.shieldDmg) * 0.3); 
                          p.addShield(7.5);
                          p.lastHitTime = Date.now();
                          particles.push(new Particle(enemy.x, enemy.y, "gray", "normal", "💀", 1.5));
                     }
                 }, 500);
             }
             return;

    }
}
