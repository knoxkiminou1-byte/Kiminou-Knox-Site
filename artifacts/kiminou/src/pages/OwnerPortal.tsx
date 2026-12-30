import { useState } from "react";
import { Link } from "wouter";
type Profile={shortBio:string;searchDescription:string;lastUpdated:string;athletics:{height:string;weightLbs:number;position:string;highSchool:string;graduationYear:number;weightSource:string};publications:unknown[];recentAcceptances:unknown[];[key:string]:unknown};
const modules=[["Biography","shortBio"],["SEO description","searchDescription"],["Athletic profile","athletics"],["Published & featured records","publications"],["Recent acceptances","recentAcceptances"]] as const;
export default function OwnerPortal(){
 const [secret,setSecret]=useState("");const [profile,setProfile]=useState<Profile|null>(null);const [sha,setSha]=useState("");const [module,setModule]=useState<typeof modules[number][1]>("shortBio");const [draft,setDraft]=useState("");const [status,setStatus]=useState("");const [busy,setBusy]=useState(false);
 const request=async(method:string,body?:unknown)=>{const response=await fetch("/api/owner-profile",{method,headers:{"Authorization":"Bearer "+secret,"Content-Type":"application/json"},...(body?{body:JSON.stringify(body)}:{})});const data=await response.json();if(!response.ok)throw Error(data.error||"Request failed");return data;};
 const load=async()=>{setBusy(true);setStatus("");try{const data=await request("GET");setProfile(data.profile);setSha(data.sha);setDraft(String(data.profile.shortBio));setModule("shortBio");}catch(e){setStatus(e instanceof Error?e.message:"Unable to sign in");}finally{setBusy(false)}};
 const choose=(m:typeof modules[number][1])=>{if(!profile)return;setModule(m);setDraft(typeof profile[m]==="string"?String(profile[m]):JSON.stringify(profile[m],null,2));};
 const stage=()=>{if(!profile)return null;const value=module==="shortBio"||module==="searchDescription"?draft:JSON.parse(draft);return {...profile,[module]:value};};
 const save=async()=>{setBusy(true);setStatus("");try{const next=stage();if(!next)return;const result=await request("POST",{sha,profile:next});setProfile(result.profile);setSha(result.sha);setStatus("Saved to GitHub. Production changes require a successful deployment.");}catch(e){setStatus(e instanceof Error?e.message:"Save failed");}finally{setBusy(false)}};
 return (
  <main id="main-content" className="wrap section">
    <h1>Owner portal</h1>
    {!profile ? (
      <form onSubmit={(e) => { e.preventDefault(); void load(); }} className="mt-8 grid max-w-md gap-5">
        <label className="field">Owner access key<input type="password" autoComplete="current-password" value={secret} onChange={(e) => setSecret(e.target.value)} required /></label>
        <div className="pl-2"><button type="submit" disabled={busy} className="btn">{busy ? "Checking" : "Sign in"}</button></div>
        <p>This only works once the server has a key set up. Your key stays in this tab and is never saved.</p>
      </form>
    ) : (
      <>
        <p className="mt-6">You're editing the public profile. <button type="button" className="link" onClick={() => { setSecret(""); setProfile(null); setSha(""); setDraft(""); setStatus(""); }}>Sign out</button></p>
        <div className="mt-8 grid gap-10 md:grid-cols-[15rem_1fr]">
          <nav aria-label="Owner modules" className="flex flex-col items-start gap-1">{modules.map(([name, key]) => <button key={key} type="button" onClick={() => choose(key)} aria-pressed={module === key} className={`min-h-11 text-left ${module === key ? "link" : ""}`}>{name}</button>)}</nav>
          <section>
            <label className="field">{modules.find((m) => m[1] === module)?.[0]}<textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={module === "shortBio" || module === "searchDescription" ? 6 : 16} /></label>
            <p className="mt-3">Saving commits the change to GitHub. It shows on the site after the next successful deployment.</p>
            <div className="mt-6 flex flex-wrap items-center gap-6 pl-2"><button type="button" disabled={busy} onClick={() => void save()} className="btn">{busy ? "Saving" : "Save to GitHub"}</button><button type="button" onClick={() => choose(module)} className="link">Discard edits</button></div>
          </section>
        </div>
      </>
    )}
    {status && <p role="status" className="mt-6 font-semibold">{status}</p>}
    <p className="mt-12"><Link href="/" className="link">Back to the site</Link></p>
  </main>
 );
}
