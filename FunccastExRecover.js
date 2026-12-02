    function castEx(p) {
        const joy = p.id === 1 ? p1Touch : p2Touch;
        if(p.cd.ex > 0 || p.hp <= 0) return;
        p.cd.ex = 30000; 
        shakeAmount = 50;
        p.target.roasted = true;
        p.roasting = true;
        setGameTimeout(()=> {p.target.roasted = false; p.roasting = false}, 3000);
        for(let i=0; i<15; i++) {
            particles.push(new Particle(p.target.x, p.target.y, "#9b59b6", "normal", "💩", 15.0, 1.0));
        }
    }

    function castRecover(p) { if(p.cd.recover > 0 || p.hp <= 0) return; playSkillSound(8888, "s1"); p.cd.recover = 45000; p.heal(p.maxHp * 0.05); }
