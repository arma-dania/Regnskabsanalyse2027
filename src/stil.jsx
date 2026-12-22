import React from "react";

/* --------------------------- STYLES (Dania Design Guide) --------------------------- */

export const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,800&family=Hanken+Grotesk:wght@400;500;600;700&family=Spline+Sans+Mono:wght@400;500&display=swap');
    .ra-root {
      --cream: #F7F4EE; --neutral: #EDE8DE; --navy: #1C2B3A; --slate: #2D4257;
      --burgundy: #6B2737; --gold: #8B6914;
      --ok: #3B6D11; --ok-bg: #EAF3DE; --err: #993C1D; --err-bg: #FAECE7;
      --ink: #1C2B3A; --ink-soft: #2D4257; --line: rgba(28,43,58,0.14);
      font-family: 'Hanken Grotesk', sans-serif; color: var(--ink);
      background: var(--cream); min-height: 100vh; width: 100%; box-sizing: border-box;
    }
    .ra-root *, .ra-root *::before, .ra-root *::after { box-sizing: border-box; }
    .ra-wrap { max-width: 1200px; margin: 0 auto; padding: 28px 22px 80px; }
    .ra-mono { font-family: 'Spline Sans Mono', monospace; }
    .ra-eyebrow { font-size: 12px; color: var(--slate); font-weight: 600; }
    .ra-h1 { font-family: 'Fraunces', serif; font-weight: 800; font-size: clamp(34px, 7vw, 58px); line-height: 1.02; margin: 10px 0 0; letter-spacing: -0.02em; color: var(--navy); }
    .ra-lead { color: var(--slate); font-size: clamp(15px, 2.4vw, 18px); max-width: 60ch; margin-top: 14px; line-height: 1.55; }
    .ra-tabs { display: flex; flex-wrap: wrap; gap: 4px; margin: 28px 0 26px; border-bottom: 1.5px solid var(--line); }
    .ra-tab { border: none; background: none; cursor: pointer; font-family: inherit; font-weight: 600; font-size: 15px; color: var(--slate); padding: 10px 13px; position: relative; transition: color .2s; }
    .ra-tab:hover { color: var(--navy); } .ra-tab.active { color: var(--navy); }
    .ra-tab.active::after { content: ''; position: absolute; left: 8px; right: 8px; bottom: -1.5px; height: 3px; background: var(--burgundy); border-radius: 3px 3px 0 0; }
        .ra-grid { display: grid; gap: 14px; }
    @media (min-width: 640px) { .ra-grid-2 { grid-template-columns: 1fr 1fr; } }
    .ra-gcard { border: 1.5px solid var(--line); border-top: 3px solid var(--burgundy); border-radius: 10px; padding: 16px 18px; background: #fff; }
    .ra-gcard h3 { font-family: 'Fraunces', serif; font-size: 20px; font-weight: 700; margin: 0 0 4px; color: var(--navy); }
    .ra-gcard .q { font-weight: 600; color: var(--navy); font-size: 14px; }
    .ra-gcard p { margin: 6px 0 0; color: var(--slate); font-size: 13.5px; line-height: 1.5; }
    .ra-gcard .count { font-size: 12px; font-weight: 700; letter-spacing: .04em; margin-top: 10px; display: inline-block; color: var(--burgundy); }
    .ra-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; align-items: center; }
    .ra-chip { border: 1.5px solid var(--line); background: #fff; border-radius: 8px; padding: 7px 14px; cursor: pointer; font-weight: 600; font-size: 13px; color: var(--slate); transition: all .15s; font-family: inherit; }
    .ra-chip:hover { border-color: var(--navy); color: var(--navy); }
    .ra-chip.active { color: var(--cream); border-color: var(--burgundy); background: var(--burgundy); }
    .ra-card { border: 1.5px solid var(--line); border-top: 3px solid var(--burgundy); border-radius: 10px; background: #fff; overflow: hidden; transition: border-color .15s; }
    .ra-card:hover { border-color: var(--navy); border-top-color: var(--burgundy); }
    .ra-card-head { display: flex; align-items: center; gap: 13px; padding: 16px 18px; cursor: pointer; }
    .ra-tag { font-size: 12.5px; font-weight: 700; color: var(--cream); background: var(--burgundy); padding: 4px 9px; border-radius: 5px; white-space: nowrap; flex-shrink: 0; }
    .ra-card-head h4 { font-family: 'Fraunces', serif; font-size: 18px; font-weight: 700; margin: 0; line-height: 1.2; color: var(--navy); }
    .ra-card-head .kort { font-size: 13px; color: var(--slate); font-weight: 600; }
    .ra-plus { margin-left: auto; flex-shrink: 0; width: 26px; height: 26px; border-radius: 50%; background: var(--navy); color: var(--cream); display: inline-flex; align-items: center; justify-content: center; font-size: 19px; font-weight: 700; line-height: 1; transition: background .15s; }
    .ra-card-head:hover .ra-plus { background: var(--slate); }
    .ra-formel { font-family: 'Spline Sans Mono', monospace; font-size: 13.5px; background: var(--neutral); border: 1px solid var(--line); border-radius: 7px; padding: 11px 13px; margin: 0 18px 4px; color: var(--navy); line-height: 1.5; }
    .ra-body { padding: 4px 18px 18px; }
    .ra-row { display: flex; gap: 10px; padding: 9px 0; border-top: 1px solid var(--line); font-size: 14px; line-height: 1.5; }
    .ra-row:first-child { border-top: none; }
    .ra-row .lab { flex: 0 0 80px; font-weight: 700; color: var(--burgundy); font-size: 12px; padding-top: 1px; }
    .ra-tip { font-size: 13px; font-style: italic; color: var(--slate); }
    .ra-sub { color: var(--slate); font-size: 14px; }
    .ra-btn { border: none; background: var(--navy); color: var(--cream); border-radius: 8px; padding: 12px 24px; font-weight: 700; font-size: 15px; cursor: pointer; font-family: inherit; transition: opacity .15s; }
    .ra-btn:hover:not(:disabled) { opacity: .9; } .ra-btn:disabled { opacity: .55; cursor: default; }
    .ra-btn.accent { background: var(--burgundy); }
    .ra-btn.sec { background: none; color: var(--navy); border: 1.5px solid var(--navy); }
    .ra-btn.sm { padding: 9px 16px; font-size: 13.5px; }
    .ra-callout { border-left: 4px solid var(--gold); background: var(--neutral); border-radius: 0 8px 8px 0; padding: 14px 16px; margin-top: 16px; font-size: 14px; line-height: 1.55; color: var(--slate); text-align: left; }
    .ra-callout b { color: var(--navy); } .ra-callout .ra-mono { color: var(--navy); }
    .ra-footer { margin-top: 40px; padding-top: 18px; border-top: 1.5px solid var(--line); font-size: 12px; color: var(--slate); }
    .ra-company { border: 1.5px solid var(--line); border-top: 3px solid var(--burgundy); border-radius: 10px; background: #fff; padding: 18px 20px; margin-bottom: 18px; }
    .ra-company .top { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .ra-company h3 { font-family: 'Fraunces', serif; font-size: 22px; margin: 0; color: var(--navy); }
    .ra-company .branche { font-size: 13px; color: var(--slate); font-weight: 600; }
    .ra-company p { margin: 8px 0 0; color: var(--slate); font-size: 14px; line-height: 1.55; }
    .ra-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-top: 12px; }
    .ra-link { background: none; border: none; color: var(--burgundy); font-weight: 700; cursor: pointer; font-size: 13px; padding: 0; text-decoration: underline; font-family: inherit; }
    .ra-hint { font-size: 12px; color: var(--slate); }
    .ra-table { width: 100%; border-collapse: collapse; font-size: 13.5px; margin: 6px 0 2px; }
    .ra-table th, .ra-table td { text-align: left; padding: 7px 10px; border-bottom: 1px solid var(--line); }
    .ra-table th { font-size: 12.5px; color: var(--slate); }
    .ra-table td.num, .ra-table th.num { text-align: right; font-family: 'Spline Sans Mono', monospace; }
    .ra-table td.udv { color: var(--slate); font-size: 12.5px; }
    .ra-tablewrap { border: 1.5px solid var(--line); border-radius: 10px; overflow: hidden; background: #fff; margin-bottom: 18px; }
    .ra-tablewrap h5 { font-family: 'Fraunces', serif; font-size: 16px; margin: 0; padding: 12px 14px 4px; color: var(--navy); }
    .ra-ta { width: 100%; min-height: 180px; resize: vertical; border: 1.5px solid var(--line); border-radius: 8px; background: #fff; padding: 14px 15px; font-family: inherit; font-size: 15px; line-height: 1.55; color: var(--navy); outline: none; }
    .ra-ta:focus { border-color: var(--navy); }
    .ra-konk { min-height: 120px; }
    .ra-idrow { display: flex; flex-wrap: wrap; gap: 12px; margin: 4px 0 14px; }
    .ra-field { display: flex; flex-direction: column; gap: 5px; flex: 1 1 200px; }
    .ra-field label { font-size: 12px; color: var(--slate); font-weight: 600; }
    .ra-input { border: 1.5px solid var(--line); border-radius: 8px; background: #fff; padding: 9px 12px; font-family: inherit; font-size: 14.5px; color: var(--navy); outline: none; }
    .ra-input:focus { border-color: var(--navy); }
    .ra-btnrow { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
    .ra-fbbox { background: #fff; border: 1.5px solid var(--line); border-left: 4px solid var(--navy); border-radius: 0 8px 8px 0; padding: 16px 18px; margin-top: 16px; white-space: pre-wrap; font-size: 14.5px; line-height: 1.6; color: var(--ink); }
    .ra-fbbox h5 { font-family: 'Fraunces', serif; font-size: 17px; margin: 0 0 8px; color: var(--navy); }
    .ra-err { color: var(--err); font-weight: 600; font-size: 14px; margin-top: 12px; }
    .ra-spinner { display: inline-block; width: 15px; height: 15px; border: 2.5px solid rgba(247,244,238,0.4); border-top-color: var(--cream); border-radius: 50%; animation: raSpin .7s linear infinite; vertical-align: -2px; margin-right: 8px; }
    .ra-spinner.dark { border-color: rgba(28,43,58,0.25); border-top-color: var(--navy); }
    @keyframes raSpin { to { transform: rotate(360deg); } }
    .ra-modelbox { border: 1.5px solid var(--line); border-left: 4px solid var(--gold); border-radius: 0 8px 8px 0; background: var(--neutral); padding: 16px 18px; margin-top: 16px; font-size: 14.5px; line-height: 1.6; color: var(--ink); white-space: pre-wrap; }
    .ra-modelbox h5 { font-family: 'Fraunces', serif; font-size: 17px; margin: 0 0 8px; color: var(--navy); }
    .ra-tips { border: 1.5px solid var(--line); border-left: 4px solid var(--gold); border-radius: 0 8px 8px 0; background: #fff; padding: 14px 16px 14px 18px; margin-top: 16px; }
    .ra-tips h5 { font-family: 'Fraunces', serif; font-size: 16px; margin: 0 0 8px; color: var(--navy); }
    .ra-tips ul { margin: 0; padding-left: 18px; }
    .ra-tips li { font-size: 14px; line-height: 1.55; color: var(--slate); margin-bottom: 6px; }
    .ra-beretning { margin-top: 14px; border: 1.5px solid var(--line); border-left: 4px solid var(--gold); border-radius: 0 8px 8px 0; background: var(--neutral); padding: 14px 18px; }
    .ra-beretning h5 { font-family: 'Fraunces', serif; font-size: 16px; margin: 0 0 8px; color: var(--navy); }
    .ra-beretning p { font-size: 14px; line-height: 1.6; color: var(--ink); margin: 0 0 9px; }
    .ra-beretning p.note { font-size: 12.5px; font-style: italic; color: var(--slate); margin: 10px 0 0; border-top: 1px solid var(--line); padding-top: 9px; }
    /* Nøgletal – uddybning */
    .ng-intro { font-size: 14px; color: var(--slate); margin: 0 0 14px; line-height: 1.55; }
    .ng-body { padding-top: 12px; }
    .ng-kort { font-family: 'Fraunces', serif; font-size: 19px; line-height: 1.35; color: var(--navy); margin: 4px 0 10px; }
    .ng-eks { background: var(--neutral); border-radius: 8px; padding: 9px 12px; font-size: 13.5px; line-height: 1.5; color: var(--ink); margin-bottom: 10px; }
    .ng-eks span { font-size: 12.5px; font-weight: 700; color: var(--burgundy); margin-right: 8px; }
    .ng-h { font-size: 12.5px; color: var(--slate); margin: 16px 0 4px; font-weight: 700; }
    .ng-p { font-size: 14.5px; line-height: 1.65; color: var(--ink); margin: 0; max-width: 72ch; }
    .ng-hl { display: grid; gap: 10px; grid-template-columns: 1fr; margin-top: 12px; }
    @media (min-width: 640px) { .ng-hl { grid-template-columns: 1fr 1fr; } }
    .ng-hl > div { border: 1.5px solid var(--line); border-radius: 8px; padding: 10px 12px; background: #fff; }
    .ng-hl b { font-size: 13px; color: var(--navy); }
    .ng-hl p { margin: 4px 0 0; font-size: 13.5px; line-height: 1.5; color: var(--slate); }
    .ng-model { margin-top: 12px; border-left: 4px solid var(--navy); background: #F3F5F8; border-radius: 0 8px 8px 0; padding: 9px 12px; }
    .ng-fald { margin-top: 10px; border-left: 4px solid var(--gold); background: #FBF3DC; border-radius: 0 8px 8px 0; padding: 9px 12px; }
    .ng-model b, .ng-fald b { font-size: 13px; color: var(--navy); }
    .ng-model p, .ng-fald p { margin: 3px 0 0; font-size: 13.5px; line-height: 1.5; color: var(--ink); }
    .ng-rel { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--line); }
    .ng-rel > span { font-size: 12.5px; color: var(--slate); font-weight: 700; margin-right: 4px; }
    .ng-rel .ra-chip { padding: 5px 11px; font-size: 12.5px; }
    /* Formuleringstrappen */
    .ra-trappehoved { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin: 8px 0 6px; }
    .ra-niveau { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; color: var(--navy); }
    .ra-trappeintro { font-size: 13.5px; color: var(--slate); line-height: 1.55; margin: 0 0 12px; }
    .ra-trin { border: 1.5px solid var(--line); border-left: 4px solid var(--burgundy); border-radius: 0 10px 10px 0; background: #fff; padding: 14px 16px 16px; margin-bottom: 12px; }
    .ra-trin4 { border-left-color: var(--gold); }
    .ra-trin-hoved { display: flex; align-items: center; gap: 12px; }
    .ra-trin-nr { flex: 0 0 30px; height: 30px; border-radius: 50%; background: var(--navy); color: var(--cream); display: inline-flex; align-items: center; justify-content: center; font-family: 'Fraunces', serif; font-weight: 800; font-size: 16px; }
    .ra-trin4 .ra-trin-nr { background: var(--gold); }
    .ra-trin-titel { display: flex; flex-direction: column; min-width: 0; flex: 1; }
    .ra-trin-titel b { font-family: 'Fraunces', serif; font-size: 17px; color: var(--navy); }
    .ra-trin-titel span { font-size: 13.5px; color: var(--slate); }
    .ra-trin-hjaelp { font-size: 13px; color: var(--slate); line-height: 1.5; margin: 8px 0 10px; }
    .ra-ta-trin { min-height: 96px; }
    .ra-maerke { font-size: 12.5px; font-weight: 700; padding: 4px 9px; border-radius: 5px; white-space: nowrap; flex-shrink: 0; }
    .ra-maerke.naaet { background: var(--ok-bg); color: var(--ok); }
    .ra-maerke.delvist { background: #FBF3DC; color: var(--gold); }
    .ra-maerke.mangler { background: var(--err-bg); color: var(--err); }
    .ra-paatvaers { font-size: 13.5px; color: var(--slate); margin: 0 0 4px; display: flex; align-items: center; gap: 8px; }
    .ra-trappe { display: inline-flex; align-items: flex-end; gap: 2px; margin-left: 8px; vertical-align: -1px; }
    .ra-trappe i { display: inline-block; width: 5px; border-radius: 1.5px; background: var(--line); }
    .ra-trappe i.fuld { background: var(--ok); }
    .ra-trappe i.halv { background: var(--gold); opacity: .7; }
    .ra-chip.active .ra-trappe i { background: rgba(247,244,238,.35); }
    .ra-chip.active .ra-trappe i.fuld { background: var(--cream); }
    .ra-chip.active .ra-trappe i.halv { background: #E8C872; opacity: 1; }
    .ra-fm { margin-top: 14px; border: 1.5px solid var(--line); border-left: 4px solid var(--navy); border-radius: 0 8px 8px 0; background: var(--neutral); padding: 12px 16px; }
    .ra-fm h5 { font-family: 'Fraunces', serif; font-size: 16px; margin: 0 0 6px; color: var(--navy); }
    .ra-fm p { font-size: 14px; line-height: 1.6; color: var(--ink); margin: 0 0 8px; }
    .ra-fm p.note { font-size: 12.5px; font-style: italic; color: var(--slate); margin: 0 0 6px; }
    .ra-trappeoversigt { display: grid; gap: 8px; }
    .ra-trappetrin { display: flex; gap: 12px; align-items: flex-start; border: 1.5px solid var(--line); border-radius: 10px; background: #fff; padding: 12px 14px; }
    .ra-trappetrin b { font-family: 'Fraunces', serif; font-size: 17px; color: var(--navy); }
    .ra-trappetrin .spm { font-size: 14px; color: var(--slate); }
    .ra-trappetrin p { margin: 4px 0 0; font-size: 13.5px; color: var(--slate); line-height: 1.5; }
    .ra-trappetrin:last-child .ra-trin-nr { background: var(--gold); }
    .ra-trappenote { font-size: 13.5px; color: var(--slate); line-height: 1.6; margin: 14px 0 0; }
    @media (max-width: 560px) { .ra-trappetrin { margin-left: 0 !important; } }
    /* Login */
    .ra-topbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; }
    .ra-bruger { font-size: 13px; color: var(--slate); font-weight: 600; display: inline-flex; gap: 12px; align-items: center; }
    .ra-login { max-width: 440px; margin-top: 30px; border: 1.5px solid var(--line); border-top: 3px solid var(--burgundy); border-radius: 10px; background: #fff; padding: 22px; display: flex; flex-direction: column; gap: 12px; }
    .ra-login h2 { font-family: 'Fraunces', serif; font-size: 24px; margin: 0; color: var(--navy); }
    .ra-login p { margin: 0; font-size: 14px; color: var(--slate); line-height: 1.55; }
    .ra-login .ra-input { font-size: 18px; letter-spacing: .08em; }
    .ra-login-underviser { font-size: 13px !important; } .ra-login-underviser a { color: var(--burgundy); font-weight: 700; }
    .ra-login-note { font-size: 12.5px !important; font-style: italic; border-top: 1px solid var(--line); padding-top: 10px; }
    /* ---- Fælles ---- */
    body { margin: 0; background: #F7F4EE; }
    .ra-root { --o-rent: #2F5D8A; --o-indt: #3F6F3A; --o-kap: #8F560C; --o-sol: #6A4C93; font-size: 16px; }
    .ra-root :focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
    .ra-root [hidden] { display: none !important; }
    .ra-h2 { font-family: 'Fraunces', serif; font-weight: 800; font-size: clamp(28px, 4.5vw, 40px); line-height: 1.1; letter-spacing: -.01em; margin: 0 0 10px; color: var(--navy); }
    .ra-h3 { font-family: 'Fraunces', serif; font-weight: 700; font-size: 23px; margin: 44px 0 14px; color: var(--navy); }
    .ra-link { font-size: 14px; padding: 5px 0; text-align: left; }
    .ra-btn.accent:disabled { background: var(--slate); }
    .ra-btn { min-height: 44px; } .ra-btn.sm { min-height: 40px; }
    .ra-lead { margin-bottom: 20px; }
    .ra-hoved { background: var(--navy); color: var(--cream); position: sticky; top: 0; z-index: 10; }
    .ra-hoved > div { max-width: 1200px; margin: 0 auto; padding: 10px 22px 2px; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .ra-logo { font-family: 'Fraunces', serif; font-weight: 800; font-size: 20px; color: var(--cream); text-decoration: none; padding: 4px 0; }
    .ra-hoved .ra-bruger { color: #C9D4E0; font-size: 14px; min-width: 0; } .ra-hoved .ra-link { color: var(--cream); white-space: nowrap; }
    .ra-hoved nav { max-width: 1200px; margin: 0 auto; padding: 0 12px; display: flex; overflow-x: auto; scrollbar-width: none; }
    .ra-hoved nav a { color: #C9D4E0; text-decoration: none; font-weight: 600; font-size: 15px; padding: 11px 10px 10px; white-space: nowrap; border-bottom: 4px solid transparent; }
    .ra-hoved nav a:hover { color: #fff; } .ra-hoved nav a[aria-current] { color: #fff; border-bottom-color: #E8C872; }
    .ra-forside { display: grid; gap: 30px; padding-top: 5vh; } .ra-forside .ra-login { margin-top: 0; border-top-width: 1.5px; border-top-color: var(--line); }
    @media (min-width: 860px) { .ra-forside { grid-template-columns: 1.2fr 1fr; align-items: center; gap: 60px; } }
    .ra-chip { min-height: 42px; font-size: 14.5px; } .ra-chip small { display: inline-block; margin-left: 8px; font-size: 12.5px; font-weight: 500; opacity: .85; }
    .ra-chip.active { background: var(--navy); border-color: var(--navy); }
    .ra-chip.omr { border-left: 5px solid var(--o); } .ra-chip.omr.active { background: var(--o); border-color: var(--o); }

    @media (max-width: 640px) {
      .ra-wrap { padding: 20px 16px 60px; }
      .ra-hoved .hold { display: none; } .ra-hoved > div { padding: 6px 16px 0; }
      .ra-table th, .ra-table td { padding: 7px 6px; } .ra-table { font-size: 14px; } .ra-table td.num { font-size: 13px; }
      .ra-ng td:first-child { overflow-wrap: anywhere; hyphens: auto; } .ra-streg { width: 48px; } .ra-table td.udv { font-size: 12.5px; }
    }

    /* ---- Nøgletal ---- */
    .ra-card { border: 1.5px solid var(--line); border-left: 5px solid var(--o); animation: none; } .ra-card:hover { border-color: var(--line); border-left-color: var(--o); }
    .ra-card h4 { margin: 0; }
    button.ra-card-head { width: 100%; background: none; border: none; text-align: left; font-family: inherit; color: inherit; }
    .ra-card-head .navn { font-family: 'Fraunces', serif; font-size: 19px; font-weight: 700; color: var(--navy); }
    .ra-card-head .omr { display: block; font: 600 13px 'Hanken Grotesk', sans-serif; color: var(--o); margin-top: 3px; }

    /* ---- Start ---- */
    .start-top h2 { font-family: 'Fraunces', serif; font-weight: 800; font-size: clamp(34px, 6vw, 54px); margin: 6px 0 8px; letter-spacing: -.02em; }
    .start-top p { font-size: 18px; line-height: 1.55; max-width: 58ch; color: var(--slate); margin: 0 0 20px; }
    .start-rute { list-style: none; margin: 44px 0 0; padding: 0; display: grid; gap: 0; }
    .start-rute li { position: relative; }
    .start-rute button { width: 100%; height: 100%; background: none; border: none; font-family: inherit; text-align: left; cursor: pointer; padding: 8px 8px 22px 62px; display: flex; flex-direction: column; align-items: flex-start; gap: 4px; color: var(--navy); border-radius: 10px; }
    .start-rute .nr { position: absolute; left: 6px; top: 2px; width: 42px; height: 42px; border-radius: 50%; background: #fff; border: 2.5px solid var(--slate); display: flex; align-items: center; justify-content: center; font-family: 'Fraunces', serif; font-weight: 800; font-size: 19px; z-index: 1; }
    .start-rute li:not(:last-child)::after { content: ""; position: absolute; left: 26px; top: 44px; bottom: -2px; width: 2.5px; background: var(--slate); opacity: .35; }
    .start-rute .klar .nr { background: var(--navy); color: var(--cream); border-color: var(--navy); }
    .start-rute .naeste .nr { background: var(--burgundy); color: #fff; border-color: var(--burgundy); }
    .start-rute b { font-family: 'Fraunces', serif; font-size: 20px; } .start-rute button:hover b { text-decoration: underline; }
    .start-rute .t { font-size: 14.5px; line-height: 1.5; color: var(--slate); } .start-rute .stand { font-size: 14px; font-weight: 700; }
    @media (min-width: 900px) {
      .start-rute { grid-template-columns: repeat(5, 1fr); }
      .start-rute button { padding: 58px 18px 10px 4px; }
      .start-rute li:not(:last-child)::after { left: 50px; right: -4px; top: 22px; bottom: auto; width: auto; height: 2.5px; }
      .start-rute .nr { left: 4px; }
    }
    .start-cases { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); }
    .start-cases button { background: #fff; border: 1.5px solid var(--line); border-radius: 10px; padding: 16px 18px; text-align: left; font-family: inherit; color: var(--navy); cursor: pointer; display: flex; flex-direction: column; gap: 3px; }
    .start-cases button:hover, .oev-liste button:hover { border-color: var(--navy); }
    .start-cases b { font-family: 'Fraunces', serif; font-size: 19px; } .start-cases .niv, .start-cases .b { font-size: 14px; color: var(--slate); }
    .start-cases .omr { display: flex; flex-wrap: wrap; gap: 4px 12px; margin-top: 10px; font-size: 13px; }
    .start-cases .omr > span { color: var(--slate); border-bottom: 3px solid var(--line); padding-bottom: 2px; } .start-cases .omr > .skrevet { border-color: var(--o); color: var(--o); font-weight: 700; }
    .start-kaede { display: grid; gap: 14px; } .start-kaede .to { display: grid; gap: 14px; } @media (min-width: 720px) { .start-kaede .to { grid-template-columns: 1fr 1fr; } }
    .start-kaede > div:not(.to), .start-kaede .to > div { border-left: 5px solid var(--o); padding: 4px 0 4px 16px; display: flex; flex-direction: column; gap: 2px; }
    .start-kaede b { font-family: 'Fraunces', serif; font-size: 18px; } .start-kaede span { font-size: 14.5px; color: var(--slate); } .start-kaede em { font-style: normal; font-weight: 700; font-size: 14px; color: var(--o); } .start-kaede i { font-style: normal; font-size: 14px; }

    /* ---- Arbejdsbordet ---- */
    .ra-company { border: none; background: none; padding: 0; margin: 6px 0 16px; }
    .ra-company h2 { font-family: 'Fraunces', serif; font-weight: 800; font-size: clamp(26px, 4vw, 36px); margin: 0; } .ra-company h2 .branche { font: 500 16px 'Hanken Grotesk', sans-serif; margin-left: 6px; }
    .ra-company p { max-width: 75ch; font-size: 15.5px; } .ra-forbehold { font-size: 14.5px !important; } .ra-forbehold a { color: var(--burgundy); font-weight: 700; }
    .ra-fold { border-bottom: 1.5px solid var(--line); padding: 4px 0; } .ra-fold summary, .ra-gruppe summary { cursor: pointer; font-weight: 700; font-size: 15.5px; padding: 10px 0; color: var(--navy); }
    .ra-fold p { margin: 0 0 10px; line-height: 1.6; } .ra-fold .note { font-style: italic; }
    .ra-omraader { display: flex; flex-wrap: wrap; gap: 6px; margin: 22px 0 0; border-bottom: 3px solid var(--navy); }
    .ra-omraader button { font: 600 15px 'Hanken Grotesk', sans-serif; border: none; border-top: 5px solid var(--o); background: #EDE8DE; color: var(--navy); padding: 9px 14px 11px; border-radius: 4px 4px 0 0; cursor: pointer; }
    .ra-omraader button[aria-pressed=true] { background: var(--o); color: #fff; }
    .ra-omraader button[aria-pressed=true] .ra-trappe i { background: rgba(255,255,255,.35); } .ra-omraader button[aria-pressed=true] .ra-trappe i.fuld { background: #fff; } .ra-omraader button[aria-pressed=true] .ra-trappe i.halv { background: #E8C872; opacity: 1; }
    .ra-bord { display: grid; gap: 24px; padding-top: 20px; }
    .ra-tal, .ra-skriv { min-width: 0; }
    @media (min-width: 1020px) {
      .ra-bord { grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr); align-items: start; }
      .ra-tal { position: sticky; top: 100px; max-height: calc(100vh - 112px); overflow-y: auto; }
    }
    .ra-tablewrap { overflow-x: auto; }
    .ra-table { font-size: 14.5px; } .ra-table th { font-size: 13px; } .ra-table td { vertical-align: middle; } .ra-table td.num { white-space: nowrap; font-size: 14px; }
    .ra-ngknap { font: inherit; color: var(--navy); background: none; border: none; padding: 5px 0; text-align: left; cursor: pointer; text-decoration: underline dotted var(--slate); text-underline-offset: 4px; } .ra-ngknap:hover { text-decoration-style: solid; }
    .ra-table td.udv { font-size: 13px; } .ra-table td.udv svg { display: block; }
    .ra-nghjaelp td { background: var(--neutral); } .ra-nghjaelp p { margin: 4px 0 8px; font-size: 14.5px; line-height: 1.5; } .ra-nghjaelp .ra-mono { font-size: 13px; }
    .ra-tabelnote { margin: 0; padding: 10px 14px; font-size: 13.5px; color: var(--slate); } .ra-tabelnote i { display: inline-block; width: 22px; border-top: 2px dashed var(--gold); vertical-align: 4px; }
    .ra-trappehoved { margin-top: 0; } .ra-trappehoved h3, .ra-rapport h3 { font-family: 'Fraunces', serif; font-size: 24px; margin: 0; }
    .ra-trappeintro { font-size: 15px; }
    .ra-trin { border: 1.5px solid var(--line); border-radius: 10px; } .ra-trin-titel span { font-size: 14.5px; } .ra-trin-hjaelp { font-size: 14px; }
    .ra-maerke { font-size: 13px; } .ra-selv { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; font-size: 14px; color: var(--slate); } .ra-selv span { margin-right: 4px; }
    .ra-selv button { font: 600 13.5px 'Hanken Grotesk', sans-serif; border: 1.5px solid var(--line); background: #fff; color: var(--navy); border-radius: 6px; padding: 8px 12px; cursor: pointer; } .ra-selv button.valgt { background: var(--navy); color: var(--cream); border-color: var(--navy); }
    .ra-trinfb { margin-top: 14px; border-top: 1.5px solid var(--line); padding-top: 12px; } .ra-trinfb h5, .ra-dintur h5 { margin: 0 0 4px; font-size: 15px; } .ra-trinfb p, .ra-dintur p { margin: 0 0 8px; font-size: 15px; line-height: 1.55; } .ra-root p.ra-sammen { font-size: 14px; color: var(--slate); }
    .ra-dintur { background: var(--navy); color: var(--cream); border-radius: 10px; padding: 18px 20px; } .ra-dintur h5 { font-family: 'Fraunces', serif; font-size: 18px; } .ra-dintur p.ra-sammen { color: #C9D4E0; } .ra-dintur .ra-btn.sec { color: var(--cream); border-color: var(--cream); }
    .ra-dintur textarea { margin-bottom: 10px; }
    .ra-modelbox .note { font-size: 14px; font-style: italic; white-space: normal; margin: 10px 0 0; }
    .ra-afslut { margin-top: 44px; display: grid; gap: 20px; } .ra-afslut .ra-trin4 { padding: 20px; } .ra-afslut .ra-trin-titel b { font-size: 24px; }
    .ra-rapport { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; } .ra-rapport p { margin: 4px 0 0; max-width: 62ch; font-size: 15px; line-height: 1.55; color: var(--slate); }
    .ra-gruppe { background: #fff; border: 1.5px solid var(--line); border-radius: 10px; padding: 6px 18px; } .ra-gruppe[open] { padding-bottom: 18px; } .ra-gruppe p { font-size: 15px; line-height: 1.55; margin: 0 0 12px; max-width: 75ch; }
    .ra-gruppe .fordel { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); } .ra-gruppe .fordel label { display: flex; flex-direction: column; gap: 5px; align-items: stretch; font-size: 14px; font-weight: 600; } .ra-gruppe .fordel span { border-left: 5px solid; padding-left: 8px; }
    .ra-gruppe .modtag { display: block; margin-top: 16px; font-size: 14.5px; font-weight: 600; } .ra-gruppe ul { list-style: none; padding: 0; display: grid; gap: 8px; font-size: 15px; } .ra-gruppe .besked { font-weight: 600; margin: 10px 0 0; }

    /* ---- Øv dig og simuleringer ---- */
    .oev-liste { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); }
    .oev-liste button { background: #fff; border: 1.5px solid var(--line); border-radius: 10px; padding: 20px; min-height: 104px; text-align: left; cursor: pointer; font-family: inherit; color: var(--navy); display: flex; flex-direction: column; gap: 6px; }
    .oev-liste b { font-family: 'Fraunces', serif; font-size: 21px; line-height: 1.3; } .oev-liste span { font-size: 15px; color: var(--slate); }
    .sm-ramme { display: grid; gap: 26px; max-width: 860px; } .sm-ramme section { min-width: 0; }
    .sm-skridt { font-size: 15px; font-weight: 700; margin: 0 0 10px; color: var(--navy); } .sm-skridt b { display: inline-flex; width: 26px; height: 26px; border-radius: 50%; background: var(--navy); color: var(--cream); align-items: center; justify-content: center; font-size: 14px; margin-right: 6px; }
    .sm-spm { font-family: 'Fraunces', serif; font-size: 22px; line-height: 1.35; margin: 0 0 14px; max-width: 46ch; }
    .sm-valg { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 16px; }
    .sm-valg button { font: 600 15px 'Hanken Grotesk', sans-serif; color: var(--navy); background: #fff; border: 1.5px solid var(--slate); border-radius: 8px; padding: 11px 15px; min-height: 44px; cursor: pointer; text-align: left; } .sm-valg button:disabled { cursor: default; opacity: .6; }
    .sm-valg button.valgt { background: var(--navy); color: var(--cream); opacity: 1; } .sm-valg button.svar { box-shadow: 0 0 0 3px #E8C872; opacity: 1; } .sm-valg button.forbi { text-decoration: line-through; opacity: .6; }
    .sm-scene { background: #fff; border: 1.5px solid var(--line); border-radius: 12px; padding: 20px; }
    .sm-svg { width: 100%; height: auto; display: block; } .sm-tal { font: 700 17px 'Hanken Grotesk', sans-serif; fill: var(--navy); } .sm-akse { font: 600 15px 'Hanken Grotesk', sans-serif; fill: var(--slate); } .sm-hvid { font: 600 15px 'Hanken Grotesk', sans-serif; fill: #fff; } .sm-hvid.stor { font-size: 19px; font-weight: 700; }
    .sm-storetal { display: flex; flex-wrap: wrap; gap: 14px 40px; margin-bottom: 18px; } .sm-storetal div { display: flex; flex-direction: column; } .sm-storetal span, .sm-storetal small { font-size: 14px; color: var(--slate); } .sm-storetal b { font-family: 'Fraunces', serif; font-size: 34px; line-height: 1.15; font-variant-numeric: tabular-nums; }
    .sm-bjaelker > div { display: grid; grid-template-columns: 190px 1fr 76px; gap: 10px; align-items: center; margin-bottom: 8px; font-size: 14.5px; } .sm-bjaelker b { text-align: right; font-variant-numeric: tabular-nums; }
    .sm-bjaelker .spor { position: relative; height: 26px; } .sm-bjaelker i { position: absolute; left: 0; border-radius: 3px; } .sm-bjaelker .foer { top: 0; bottom: 0; background: #DDE3E9; } .sm-bjaelker .nu { top: 6px; bottom: 6px; background: var(--slate); } .sm-bjaelker .nu.res { background: var(--o-rent); } .sm-bjaelker .nu.minus { background: repeating-linear-gradient(45deg, var(--o-rent) 0 5px, #fff 5px 9px); }
    @media (max-width: 560px) { .sm-bjaelker > div { grid-template-columns: 1fr 70px; } .sm-bjaelker .spor { grid-column: 1 / -1; grid-row: 2; } }
    .sm-skydere { display: grid; gap: 12px 28px; margin-top: 20px; padding-top: 16px; border-top: 1.5px solid var(--line); } @media (min-width: 640px) { .sm-skydere { grid-template-columns: 1fr 1fr; } .sm-skydere > p { grid-column: 1 / -1; } }
    .sm-skyder span { display: flex; justify-content: space-between; font-size: 14.5px; } .sm-skyder input { width: 100%; height: 34px; accent-color: var(--burgundy); margin: 0; cursor: pointer; }
    .sm-note { font-size: 14px; line-height: 1.5; color: var(--slate); margin: 8px 0; max-width: 70ch; } .sm-frigjort { font-size: 15.5px; margin: 6px 0; }
    .sm-rejse { margin: 34px 0 14px; } .sm-rejse .linje { position: relative; display: flex; height: 40px; } .sm-rejse i { font-style: normal; font-size: 13.5px; font-weight: 700; color: #fff; display: flex; align-items: center; padding-left: 8px; overflow: hidden; white-space: nowrap; }
    .sm-rejse .lager { background: var(--o-kap); } .sm-rejse .debitor { background: var(--o-rent); } .sm-rejse .kreditor { background: #DDE3E9; color: var(--navy); } .sm-rejse .selv { background: var(--navy); } .sm-rejse .under { margin-top: 4px; height: 32px; }
    .sm-rejse .moent { position: absolute; top: -26px; width: 34px; height: 34px; margin-left: -17px; border-radius: 50%; background: #E8C872; border: 2.5px solid var(--gold); color: var(--navy); font-weight: 800; font-size: 13px; display: flex; align-items: center; justify-content: center; z-index: 1; }
    .sm-ta { min-height: 76px; } .sm-forklar .ra-btn { margin-top: 10px; } .sm-ramt { font-size: 16px; margin: 0 0 10px; } .sm-svar { font-size: 15.5px; } .sm-svar p { margin: 0 0 8px; }
    .sm-ledelse { max-width: 960px; } .sm-ledelse fieldset { border: none; padding: 0; margin: 0 0 28px; min-width: 0; } .sm-ledelse legend { font-family: 'Fraunces', serif; font-weight: 700; font-size: 20px; display: flex; align-items: center; gap: 10px; margin-bottom: 10px; } .sm-ledelse legend .ra-trin-nr { width: 30px; }
    .sm-kort { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); margin-bottom: 10px; } .sm-kort label { background: #fff; border: 1.5px solid var(--line); border-radius: 8px; padding: 12px 14px; display: grid; gap: 4px; cursor: pointer; font-size: 15px; } .sm-kort label.valgt { border-color: var(--navy); box-shadow: inset 0 0 0 1.5px var(--navy); } .sm-kort input { accent-color: var(--navy); width: 18px; height: 18px; margin: 0; } .sm-kort span { font-size: 14px; color: var(--slate); }
    .sm-2026 h4 { font-family: 'Fraunces', serif; font-size: 23px; margin: 0 0 10px; } .sm-efter { display: grid; gap: 8px; margin: 14px 0; font-size: 15.5px; }

    /* ---- Find fejlen ---- */
    .ff { max-width: 780px; } .ff-prikker { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 20px; } .ff-prikker button { width: 42px; height: 42px; border-radius: 50%; border: 2px solid var(--slate); background: #fff; font: 700 15px 'Hanken Grotesk', sans-serif; color: var(--navy); cursor: pointer; } .ff-prikker .klar { background: var(--navy); color: var(--cream); } .ff-prikker .nu { box-shadow: 0 0 0 3px #E8C872; }
    .ff-tekst { margin-bottom: 24px; } .ff-tekst > button:not(.ra-btn) { display: block; width: 100%; text-align: left; background: #fff; border: 1.5px solid var(--line); margin-bottom: 6px; border-radius: 6px; padding: 13px 16px; font: 500 17px/1.5 'Hanken Grotesk', sans-serif; color: var(--ink); cursor: pointer; } .ff-tekst > button:not(.ra-btn):hover:not(:disabled) { border-color: var(--navy); } .ff-tekst > button.ramt { border-color: var(--navy); box-shadow: inset 6px 0 0 var(--gold); } .ff-tekst > button.forbi { opacity: .6; }
    .ff-svar { font-size: 15.5px; line-height: 1.55; } .ff-tekst .ra-btn { margin-top: 10px; }

    /* ---- ESG ---- */
    .esg-to { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; } .esg-to select { flex: 1 1 200px; min-width: 0; min-height: 44px; } .esg-felt { display: block; margin-bottom: 16px; } .esg .sm-skridt { display: block; }

    /* ---- Afstemning og storskærm ---- */
    .st { max-width: 720px; } .st-valg { flex-direction: column; } .st-valg button { font-size: 17px; padding: 16px 18px; }
    .st-fordeling { display: grid; gap: 14px; margin: 10px 0 18px; } .st-fordeling > div { display: grid; grid-template-columns: 1fr auto; gap: 4px 12px; font-size: 16px; } .st-fordeling > div > div { grid-column: 1 / -1; grid-row: 2; background: var(--neutral); height: 22px; border-radius: 4px; overflow: hidden; } .st-fordeling i { display: block; height: 100%; background: var(--slate); transition: width .8s ease; } .st-fordeling .svar i { background: var(--burgundy); } .st-fordeling .svar span { font-weight: 800; }
    .st-skaerm { position: fixed; inset: 0; z-index: 50; overflow-y: auto; padding: 24px clamp(20px, 5vw, 80px) 60px; } .st-top { display: flex; justify-content: space-between; font-size: 16px; margin-bottom: 24px; }
    .st-spm { font-family: 'Fraunces', serif; font-weight: 700; font-size: clamp(28px, 3.6vw, 48px); line-height: 1.2; max-width: 30ch; margin: 0 0 24px; } .st-muligheder { font-size: clamp(20px, 2.2vw, 30px); line-height: 1.7; padding-left: 1.4em; } .st-antal { font-size: 22px; } .st-antal b { font-family: 'Fraunces', serif; font-size: 64px; }
    .st-skaerm .st-fordeling > div { font-size: 22px; } .st-skaerm .sm-ramme { max-width: 1050px; margin: 20px 0; } .st-skaerm .ra-callout { font-size: 20px; }
    @media (prefers-reduced-motion: reduce) { .ra-root *, .ra-root *::before { animation: none !important; transition: none !important; } }
    @media print { .ra-hoved { display: none; } }
  `}</style>
);
