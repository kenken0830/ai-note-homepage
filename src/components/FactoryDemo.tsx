"use client";
import {useState} from "react";

export function FactoryDemo({en=false,headingLevel:Heading="h2"}:{en?:boolean;headingLevel?:"h2"|"h3"}) {
 const [seen,save]=useState<string[]>([]);
 const tr=(j:string,e:string)=>en?e:j;
 const orders=[["A12",2400,2400],["B25",900,800],["A12",2400,2400]] as const;
 return <div className="tryLab"><Heading>{tr("Factory OSで二重処理を防ぐ","Prevent duplicate orders with Factory OS")}</Heading>
 <p>{tr("注文番号と入金額を照らし合わせ、一度処理した注文を記録します。例の3件を順に照合してみてください。","Match paid amounts to orders and remember which ones passed. Check all three sample rows.")}</p>
 <ol>{orders.map(([id,amount,paid],i)=><li key={i}>{id}　{tr("注文","Due")} ¥{amount} / {tr("入金","Paid")} ¥{paid}　<strong>{seen[i]}</strong></li>)}</ol>
 <div aria-live="polite">{seen.length===3 && <p>{tr("一致は1件です。差額のある注文は人が確認し、同じ番号を二度出荷しません。分割入金の場合は取引番号も必要です。","One match. Review the short payment and skip the repeated order. Split payments also need transaction IDs.")}</p>}</div>
 <button type="button" onClick={()=>{
 if(seen.length===3){save([]);return}
 const [id,amount,paid]=orders[seen.length];
 save([...seen,orders.slice(0,seen.length).some(o=>o[0]===id)?tr("重複","Duplicate"):amount!==paid?tr("差額あり","Mismatch"):tr("一致","Matched")])
 }}>{seen.length===3?tr("もう一度試す","Reset"):tr("次の注文を照合","Check next order")}</button>
 <p>{tr("架空の注文による練習です。実際の注文や口座には接続しません。","A simulation with fictitious orders. No account connection.")}</p></div>
}
