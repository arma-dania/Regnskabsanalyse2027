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
    .ra-wrap { max-width: 980px; margin: 0 auto; padding: 30px 22px 80px; }
    .ra-mono { font-family: 'Spline Sans Mono', monospace; }
    .ra-eyebrow { font-size: 12px; letter-spacing: 0.22em; text-transform: uppercase; color: var(--slate); font-weight: 600; }
    .ra-h1 { font-family: 'Fraunces', serif; font-weight: 800; font-size: clamp(34px, 7vw, 58px); line-height: 1.02; margin: 10px 0 0; letter-spacing: -0.02em; color: var(--navy); }
    .ra-lead { color: var(--slate); font-size: clamp(15px, 2.4vw, 18px); max-width: 60ch; margin-top: 14px; line-height: 1.55; }
    .ra-tabs { display: flex; flex-wrap: wrap; gap: 4px; margin: 28px 0 26px; border-bottom: 1.5px solid var(--line); }
    .ra-tab { border: none; background: none; cursor: pointer; font-family: inherit; font-weight: 600; font-size: 15px; color: var(--slate); padding: 10px 13px; position: relative; transition: color .2s; }
    .ra-tab:hover { color: var(--navy); } .ra-tab.active { color: var(--navy); }
    .ra-tab.active::after { content: ''; position: absolute; left: 8px; right: 8px; bottom: -1.5px; height: 3px; background: var(--burgundy); border-radius: 3px 3px 0 0; }
    .ra-fade { animation: raFade .4s ease both; }
    @keyframes raFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
    .ra-grid { display: grid; gap: 14px; }
    @media (min-width: 640px) { .ra-grid-2 { grid-template-columns: 1fr 1fr; } }
    .ra-gcard { border: 1.5px solid var(--line); border-top: 3px solid var(--burgundy); border-radius: 10px; padding: 16px 18px; background: #fff; animation: raFade .4s ease both; }
    .ra-gcard h3 { font-family: 'Fraunces', serif; font-size: 20px; font-weight: 700; margin: 0 0 4px; color: var(--navy); }
    .ra-gcard .q { font-weight: 600; color: var(--navy); font-size: 14px; }
    .ra-gcard p { margin: 6px 0 0; color: var(--slate); font-size: 13.5px; line-height: 1.5; }
    .ra-gcard .count { font-size: 12px; font-weight: 700; letter-spacing: .04em; margin-top: 10px; display: inline-block; color: var(--burgundy); }
    .ra-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; align-items: center; }
    .ra-chip { border: 1.5px solid var(--line); background: #fff; border-radius: 8px; padding: 7px 14px; cursor: pointer; font-weight: 600; font-size: 13px; color: var(--slate); transition: all .15s; font-family: inherit; }
    .ra-chip:hover { border-color: var(--navy); color: var(--navy); }
    .ra-chip.active { color: var(--cream); border-color: var(--burgundy); background: var(--burgundy); }
    .ra-card { border: 1.5px solid var(--line); border-top: 3px solid var(--burgundy); border-radius: 10px; background: #fff; overflow: hidden; transition: border-color .15s; animation: raFade .4s ease both; }
    .ra-card:hover { border-color: var(--navy); border-top-color: var(--burgundy); }
    .ra-card-head { display: flex; align-items: center; gap: 13px; padding: 16px 18px; cursor: pointer; }
    .ra-tag { font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--cream); background: var(--burgundy); padding: 4px 9px; border-radius: 5px; white-space: nowrap; flex-shrink: 0; }
    .ra-card-head h4 { font-family: 'Fraunces', serif; font-size: 18px; font-weight: 700; margin: 0; line-height: 1.2; color: var(--navy); }
    .ra-card-head .kort { font-size: 13px; color: var(--slate); font-weight: 600; }
    .ra-plus { margin-left: auto; flex-shrink: 0; width: 26px; height: 26px; border-radius: 50%; background: var(--navy); color: var(--cream); display: inline-flex; align-items: center; justify-content: center; font-size: 19px; font-weight: 700; line-height: 1; transition: background .15s; }
    .ra-card-head:hover .ra-plus { background: var(--slate); }
    .ra-formel { font-family: 'Spline Sans Mono', monospace; font-size: 13.5px; background: var(--neutral); border: 1px solid var(--line); border-radius: 7px; padding: 11px 13px; margin: 0 18px 4px; color: var(--navy); line-height: 1.5; }
    .ra-body { padding: 4px 18px 18px; }
    .ra-row { display: flex; gap: 10px; padding: 9px 0; border-top: 1px solid var(--line); font-size: 14px; line-height: 1.5; }
    .ra-row:first-child { border-top: none; }
    .ra-row .lab { flex: 0 0 80px; font-weight: 700; color: var(--burgundy); font-size: 12px; letter-spacing: .03em; text-transform: uppercase; padding-top: 1px; }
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
    .ra-table th { font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: var(--slate); }
    .ra-table td.num, .ra-table th.num { text-align: right; font-family: 'Spline Sans Mono', monospace; }
    .ra-table td.udv { color: var(--slate); font-size: 12.5px; }
    .ra-tablewrap { border: 1.5px solid var(--line); border-radius: 10px; overflow: hidden; background: #fff; margin-bottom: 18px; }
    .ra-tablewrap h5 { font-family: 'Fraunces', serif; font-size: 16px; margin: 0; padding: 12px 14px 4px; color: var(--navy); }
    .ra-ta { width: 100%; min-height: 180px; resize: vertical; border: 1.5px solid var(--line); border-radius: 8px; background: #fff; padding: 14px 15px; font-family: inherit; font-size: 15px; line-height: 1.55; color: var(--navy); outline: none; }
    .ra-ta:focus { border-color: var(--navy); }
    .ra-konk { min-height: 120px; }
    .ra-idrow { display: flex; flex-wrap: wrap; gap: 12px; margin: 4px 0 14px; }
    .ra-field { display: flex; flex-direction: column; gap: 5px; flex: 1 1 200px; }
    .ra-field label { font-size: 12px; letter-spacing: .04em; text-transform: uppercase; color: var(--slate); font-weight: 600; }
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
    .ng-eks span { font-size: 10.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--burgundy); margin-right: 8px; }
    .ng-h { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--slate); margin: 16px 0 4px; font-weight: 700; }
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
    .ng-rel > span { font-size: 11.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--slate); font-weight: 700; margin-right: 4px; }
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
    .ra-maerke { font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; padding: 4px 9px; border-radius: 5px; white-space: nowrap; flex-shrink: 0; }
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
  `}</style>
);
