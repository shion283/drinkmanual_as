
const drinks = [

{
    name:"ウィスキー",
    category:"ウィスキー",
    taste:"コクがあり、ほのかな甘味や苦味がある",
    aroma:"樽、バニラ、穀物、スモーキーな香りなど",
    alcohol:"40〜46%程度",
    feature:"穀物を原料とし、主に樽で熟成させた蒸留酒。",
    cocktails:"ハイボール、コークハイ、ジンジャーハイ",
    guide:"樽の香りと深い味わいが特徴のお酒です。"
},

{
    name:"ジン",
    category:"スピリッツ",
    taste:"すっきりとしていて、やや苦味がある",
    aroma:"ジュニパーベリー、ハーブ、柑橘系",
    alcohol:"37.5〜47%程度",
    feature:"ジュニパーベリーなどの植物で香り付けした蒸留酒。",
    cocktails:"ジントニック、ジンソーダ、ジンバック",
    guide:"ハーブや柑橘系の爽やかな香りが特徴です。"
},

{
    name:"ラム",
    category:"スピリッツ",
    taste:"まろやかで、種類によってコクがある",
    aroma:"サトウキビ、バニラ、カラメルなど",
    alcohol:"40%前後",
    feature:"サトウキビ由来の原料から造られる蒸留酒。",
    cocktails:"ラムコーク、ラムソーダ、ラムバック",
    guide:"サトウキビ由来の甘い香りが特徴のお酒です。"
},

{
    name:"カシス",
    category:"リキュール",
    taste:"濃厚で甘酸っぱい",
    aroma:"黒すぐり、ベリー系",
    alcohol:"15〜20%程度",
    feature:"黒すぐりを使用した果実系リキュール。",
    cocktails:"カシスオレンジ、カシスソーダ、カシスウーロン",
    guide:"ベリー系の甘酸っぱい味わいのお酒です。"
},

{
    name:"ピーチ",
    category:"リキュール",
    taste:"フルーティーで甘い",
    aroma:"桃",
    alcohol:"15〜25%程度",
    feature:"桃の風味を持つ果実系リキュール。",
    cocktails:"ファジーネーブル、ピーチウーロン",
    guide:"桃の甘い香りが特徴のフルーティーなお酒です。"
},

{
    name:"マリブ",
    category:"リキュール",
    taste:"甘く、まろやか",
    aroma:"ココナッツ",
    alcohol:"21%（一般的なマリブ）",
    feature:"ラムをベースにしたココナッツ風味のリキュール。",
    cocktails:"マリブコーク、マリブオレンジ",
    guide:"ココナッツの甘い香りがする南国風のお酒です。"
},

{
    name:"アマレット",
    category:"リキュール",
    taste:"濃厚な甘味とほのかな苦味",
    aroma:"杏仁豆腐、アーモンドに似た香り",
    alcohol:"20〜30%程度",
    feature:"杏仁やアーモンドに似た香りを持つリキュール。",
    cocktails:"アマレットジンジャー",
    guide:"杏仁豆腐のような甘い香りが特徴のお酒です。"
},

{
    name:"モナン パッションフルーツ",
    category:"シロップ",
    taste:"甘酸っぱくトロピカル",
    aroma:"パッションフルーツ",
    alcohol:"0%",
    feature:"南国系の果実風味を持つノンアルコールシロップ。",
    cocktails:"パッションフルーツソーダ",
    guide:"南国のフルーツのような甘酸っぱい味わいです。"
},

{
    name:"モナン グリーンアップル",
    category:"シロップ",
    taste:"爽やかな甘味と酸味",
    aroma:"青りんご",
    alcohol:"0%",
    feature:"青りんご風味のノンアルコールシロップ。",
    cocktails:"グリーンアップルソーダ",
    guide:"青りんごの爽やかな甘酸っぱさが特徴です。"
},

{
    name:"麦焼酎",
    category:"焼酎",
    taste:"すっきりとしていて、比較的クセが少ない",
    aroma:"麦、穀物、香ばしい香り",
    alcohol:"20〜25%程度",
    feature:"麦を主原料とした蒸留酒。",
    cocktails:"ウーロンハイ、麦ソーダ、レモンサワー",
    guide:"比較的クセが少なく、すっきりした焼酎です。"
},

{
    name:"芋焼酎",
    category:"焼酎",
    taste:"コクがあり、ふくよかな味わい",
    aroma:"さつまいも特有の香り",
    alcohol:"20〜25%程度",
    feature:"さつまいもを主原料とした蒸留酒。",
    cocktails:"芋ソーダ、ウーロンハイ、芋の水割り",
    guide:"さつまいも特有の香りとコクがある焼酎です。"
},

{
    name:"梅酒",
    category:"リキュール",
    taste:"甘酸っぱく、まろやか",
    aroma:"梅",
    alcohol:"8〜15%程度",
    feature:"梅の実を酒と糖類に漬け込んで造るお酒。",
    cocktails:"梅酒ソーダ、梅酒ロック",
    guide:"梅の爽やかな酸味と甘味が楽しめるお酒です。"
},

{
    name:"カルピス",
    category:"ノンアルコール",
    taste:"乳酸由来の甘酸っぱさ",
    aroma:"乳酸飲料特有の香り",
    alcohol:"0%",
    feature:"乳酸菌などを利用して造られた乳性飲料。",
    cocktails:"カルピスウォーター、カルピスソーダ",
    guide:"まろやかで甘酸っぱい乳性飲料です。"
},

{
    name:"自家製レモンスカッシュ",
    category:"ノンアルコール",
    taste:"レモンの酸味と甘味",
    aroma:"レモン、柑橘系",
    alcohol:"0%（酒類を加えない場合）",
    feature:"自家製のレモンベースを使用したドリンク。",
    cocktails:"レモンスカッシュ、レモネード、ホットレモネード",
    guide:"レモンの爽やかな酸味が楽しめるドリンクです。"
},

{
    name:"クラフトジンジャーエール",
    category:"ノンアルコール",
    taste:"生姜の辛味と甘味",
    aroma:"生姜、スパイス",
    alcohol:"0%（酒類を加えない場合）",
    feature:"生姜の風味を楽しむドリンク。",
    cocktails:"クラフトジンジャーエール、ホットジンジャー",
    guide:"生姜の香りとピリッとした辛味が特徴です。"
},

{
    name:"ビール",
    category:"ビール",
    taste:"苦味、麦芽のコク",
    aroma:"ホップ、麦芽",
    alcohol:"4〜6%程度",
    feature:"麦芽やホップなどを原料とした醸造酒。",
    cocktails:"シャンディガフ、ビターオレンジ、パナシェ",
    guide:"ホップの苦味と麦芽のコクが特徴です。"
},

{
    name:"ノンアルコールビール",
    category:"ノンアルコール",
    taste:"ビールに似た苦味と爽快感",
    aroma:"麦芽、ホップ系",
    alcohol:"商品による",
    feature:"ビールに似た味わいの低アルコールまたはアルコールゼロ飲料。",
    cocktails:"ノンアルコールビール",
    guide:"ビールに近い味わいを楽しめるドリンクです。"
},

{
    name:"白ワイン",
    category:"ワイン",
    taste:"爽やかな酸味、果実味",
    aroma:"柑橘、りんご、白い花など",
    alcohol:"11〜14%程度",
    feature:"主にブドウの果汁を発酵させて造るワイン。",
    cocktails:"オペレーター、スプリッツァー",
    guide:"爽やかな酸味とフルーティーな香りが特徴です。"
},

{
    name:"赤ワイン",
    category:"ワイン",
    taste:"果実味、酸味、渋味",
    aroma:"ベリー、ブドウ、樽など",
    alcohol:"12〜15%程度",
    feature:"主に黒ブドウを果皮とともに発酵させたワイン。",
    cocktails:"キティ、カリモーチョ、ワインクーラー、カーディナル",
    guide:"果実の風味とほどよい渋味が特徴です。"
},

{
    name:"スパークリングワイン(乾杯酒)",
    category:"ワイン",
    taste:"爽やかな酸味と炭酸の刺激",
    aroma:"ブドウ、柑橘、果実系",
    alcohol:"10〜13%程度",
    feature:"炭酸ガスを含む発泡性ワイン。",
    cocktails:"ミモザ",
    guide:"炭酸の爽快感がある華やかなワインです。"
},

{
    name:"日本酒(菊正宗)",
    category:"日本酒",
    taste:"米の旨味、商品によって辛口",
    aroma:"米、麹",
    alcohol:"15〜16%程度",
    feature:"米、米麹、水などを原料とした醸造酒。",
    cocktails:"冷酒、熱燗、常温",
    guide:"お米の旨味を楽しめる日本酒です。"
},

{
    name:"獺祭(だっさい)",
    category:"日本酒",
    taste:"フルーティーで上品な甘味と旨味",
    aroma:"華やかな果実系の香り",
    alcohol:"商品による",
    feature:"純米大吟醸を中心とした日本酒ブランド。",
    cocktails:"そのまま",
    guide:"華やかな香りと上品な味わいの日本酒です。"
},

{
    name:"澪(みお)",
    category:"日本酒",
    taste:"甘酸っぱく、爽やか",
    aroma:"米、フルーティーな香り",
    alcohol:"5%（一般的な澪）",
    feature:"発泡性のあるスパークリング清酒。",
    cocktails:"そのまま",
    guide:"甘酸っぱく、炭酸の入った飲みやすい日本酒です。"
},

{
    name:"グレナデン",
    category:"シロップ",
    taste:"甘酸っぱい",
    aroma:"ザクロや赤い果実系",
    alcohol:"通常0%",
    feature:"ザクロ風味などの赤色のシロップ。原材料は商品によって異なる。",
    cocktails:"ワインクーラー",
    guide:"甘酸っぱい果実風味のシロップです。"
}

];


document.getElementById("categoryFilter")
    .addEventListener("change", displayDescriptions);

document.getElementById("drinkSearch")
    .addEventListener("input", displayDescriptions);


function displayDescriptions(){

    const category = document.getElementById("categoryFilter").value;

    const search = document.getElementById("drinkSearch")
        .value.trim().toLowerCase();

    let html = "";
    let count = 0;

    for(const drink of drinks){

        if(category && category !== drink.category) continue;

        const searchText = Object.values(drink)
            .join(" ").toLowerCase();

        if(search && !searchText.includes(search)) continue;

        count++;

        html += `
        <div class="card description-card">

            <span class="category-tag">
                ${drink.category}
            </span>

            <h3>${drink.name}</h3>

            <p><strong>味：</strong>${drink.taste}</p>

            <p><strong>香り：</strong>${drink.aroma}</p>

            <p><strong>度数：</strong>${drink.alcohol}</p>

            <p><strong>特徴：</strong>${drink.feature}</p>

            <p><strong>代表的なドリンク：</strong>
            ${drink.cocktails}</p>

            <div class="customer-guide">
                <strong>お客様への説明例</strong>
                <p>${drink.guide}</p>
            </div>

        </div>
        `;

    }

    document.getElementById("resultCount")
        .textContent = `${count}件表示`;

    document.getElementById("descriptionList")
        .innerHTML = html || "<p>該当するドリンクがありません。</p>";

}

displayDescriptions();
