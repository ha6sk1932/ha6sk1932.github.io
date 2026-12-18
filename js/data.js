/* ============================================================
   ★ はるすけ TRPGサイトの中身データ ★
   普段の更新はこのファイル (js/data.js) だけ触ればOKです。

   シナリオを増やすときは scenarios の1行をコピーして書き換えるだけ。
   status: "done"=通過済み / "planned"=通過予定 / "dropped"=抱え落ち
   image:  立ち絵の場所。例 "assets/characters/shinomiya-kazu.png"
           画像は assets/characters/ フォルダに入れてください。
           空 "" なら「立ち絵未設定」の枠が表示されます。
   ============================================================ */
var SITE_DATA = {
  scenarios: [
    { status:"done", title:"夏よ、攫って。", ho:"", character:"柳田 鋼", reading:"やなぎだ こう", image:"" },
    { status:"done", title:"アンダーテリング", ho:"HO2作家", character:"塩野 陸", reading:"しおの りく", image:"" },
    { status:"done", title:"革命乙女ローダンセ", ho:"HO1", character:"大野 沙織", reading:"おおの さおり", image:"" },
    { status:"done", title:"四季送り", ho:"HO肆 冬", character:"白石 氷雨", reading:"しらいし ひさめ", image:"assets/characters/02hisame.webp" },
    { status:"done", title:"Wan！Day", ho:"HO人間", character:"桑染 克也", reading:"くわぞめ かつや", image:"assets/characters/03kuwazome.webp" },
    { status:"done", title:"遺香廻り", ho:"HO2線香", character:"常盤 丁子", reading:"ときわ ちょうじ", image:"assets/characters/04tokiwa.webp" },
    { status:"done", title:"ソープスクール", ho:"HO3先生は優しく話してくれる", character:"茜屋 真尋", reading:"あかねや まひろ", image:"assets/characters/05akaneya.webp" },
    { status:"done", title:"VOID", ho:"HO3", character:"紺野 和樹", reading:"こんの かずき", image:"assets/characters/06konnno.webp" },
    { status:"done", title:"序列祓魔‐神を殺す祈祷術", ho:"HO4挑戦者", character:"神崎 錫", reading:"かんざき すず", image:"assets/characters/07kanzaki.webp" },
    { status:"done", title:"異能警察は英雄じゃない", ho:"HO2恋心", character:"黒瀬 美月", reading:"くろせ みつき", image:"assets/characters/08mituki.webp" },
    { status:"done", title:"Mua", ho:"HO2 後輩", character:"柏野 光輝", reading:"かしの こうき", image:"assets/characters/09kasino.webp" },
    { status:"done", title:"レプリカントの葬列", ho:"HO2贋作師", character:"灰", reading:"かい", image:"assets/characters/10kai.webp" },
    { status:"done", title:"実験体δは青に微笑む", ho:"", character:"常盤 和葉", reading:"ときわ かずは", image:"assets/characters/11Tokiwa.webp" },
    { status:"done", title:"純潔と鉄血", ho:"HO2鉄血", character:"カロン・クローフィ", reading:"", image:"assets/characters/12calon.webp" },
    { status:"done", title:"彼方からの君に捧ぐ", ho:"PC2", character:"深川 詩織", reading:"ふかがわ しおり", image:"assets/characters/13fukagawa.webp" },
    { status:"done", title:"＿＿＿＿＿が消えた夏", ho:"", character:"白取 翔太", reading:"しらとり しょうた", image:"assets/characters/14shiratori.webp" },
    { status:"done", title:"ロトカ・ヴォルテラの愛堕討ち", ho:"HO1極道者", character:"篠宮 和", reading:"しのみや かず", image:"assets/characters/15shinomiya.webp" },
    { status:"done", title:"ラプラスの遺言", ho:"HO1後生鰻", character:"篠宮 和", reading:"しのみや かず", image:"assets/characters/15shinomiya.webp" },
    { status:"done", title:"ヤツメ穴(7版)", ho:"", character:"浅利 夏希", reading:"あさり なつき", image:"assets/characters/16asari.webp" },
    { status:"done", title:"群青、暴けど。", ho:"HO問題児", character:"外神 零", reading:"とがみ れい", image:"assets/characters/18togami.webp" },
    { status:"done", title:"人間失覚殺人癖", ho:"HO4", character:"呂色 彩", reading:"ろいろ いろ", image:"assets/characters/17roiro.webp" },
    { status:"done", title:"父の不倫に感謝しています", ho:"", character:"朽葉 悠真", reading:"くちは ゆうま", image:"assets/characters/19kutiha.webp" },
    { status:"done", title:"我ら黒客村デバッカーズ！", ho:"", character:"三島 航", reading:"みしま こう", image:"assets/characters/20misima.webp" },
    { status:"done", title:"胡桃炸裂症候群", ho:"HO刑事", character:"白波 颯真", reading:"しらなみ そうま", image:"assets/characters/21siranami.webp" },
    { status:"done", title:"1st GAME-捜査一課は、英雄じゃない-", ho:"", character:"安藤 愛莉", reading:"あんどう あいり", image:"assets/characters/22andou.webp" },
    { status:"done", title:"怪祓─カイブツ─", ho:"HO1 怪祓師", character:"相良 遊", reading:"さがら ゆう", image:"assets/characters/23sagara.webp" },
    { status:"done", title:"ようこそ！迷冥市役所都市伝説課へ！", ho:"HO1", character:"木伐", reading:"きこり", image:"assets/characters/24kikori.webp" },
    { status:"done", title:"鰯と柊", ho:"HO1", character:"天城 透", reading:"あまぎ とおる", image:"assets/characters/25amagi.webp" },
    { status:"done", title:"恐怖！怪奇！実録！人喰い廃墟！ に行ってみたｗ", ho:"HO3 コメンテーター", character:"松本 みりあ", reading:"まつもと みりあ", image:"assets/characters/26matumoto.webp" },
    { status:"done", title:"モーンガータの魔法使い", ho:"HO1 新入生", character:"エマ・ステラ", reading:"Emma Stella", image:"assets/characters/27ema.webp" }, 
    { status:"done", title:"ロールシャッハシンドローム", ho:"", character:"", reading:"", image:"", note:"継続" },
    { status:"done", title:"暑と寒", ho:"", character:"", reading:"", image:"", note:"継続" },
    { status:"done", title:"ただI LOVE YOU を言いたくて", ho:"", character:"", reading:"", image:"", note:"継続" },
    { status:"done", title:"SPACE", ho:"", character:"", reading:"", image:"", note:"継続" },
    { status:"done", title:"全部お前かよ", ho:"", character:"", reading:"", image:"", note:"継続" },
    { status:"planned", title:"快刀乱魔", ho:"HO4月", character:"望月 愛衣", reading:"もちづき めい", image:"assets/characters/27ema.webp" },
    { status:"planned", title:"不夜一夜", ho:"HO2ワインレッド", character:"零夜", reading:"れいや", image:"" },
    { status:"planned", title:"ロトアダクエスト", ho:"", character:"", reading:"", image:"" },
    { status:"planned", title:"ダズルコード", ho:"HO2", character:"", reading:"", image:"" },
    { status:"planned", title:"ゴーストレコード", ho:"HO3", character:"", reading:"", image:"" },
    { status:"planned", title:"イザナミの棺", ho:"HO1", character:"", reading:"", image:"" },
    { status:"planned", title:"拝啓、贖イ郵便局の皆様へ", ho:"HO南", character:"", reading:"", image:"" },
    { status:"planned", title:"ニトロとレモン", ho:"HOレモン", character:"", reading:"", image:"" },
    { status:"dropped", title:"魔法少女は死を唄え", ho:"HO3癒やし手", character:"", reading:"", image:"" },
    { status:"dropped", title:"堕ちて、明星", ho:"HO明星", character:"", reading:"", image:"" },
    { status:"dropped", title:"Dazzle. Chord.", ho:"HO2秀才ピアニスト", character:"", reading:"", image:"" },
    { status:"dropped", title:"かいぶつたちとマホラカルト", ho:"HO3鬼", character:"", reading:"", image:"" },
    { status:"dropped", title:"死季の亡霊達", ho:"HO春", character:"", reading:"", image:"" },
    { status:"dropped", title:"誰がロックを殺すのか", ho:"HO4", character:"", reading:"", image:"" },
    { status:"dropped", title:"死刑執行人共", ho:"HO3", character:"", reading:"", image:"" },
    { status:"dropped", title:"サイレン清掃会社", ho:"HO3刻印物", character:"", reading:"", image:"" },
    { status:"dropped", title:"DINER:TWIN ORDERS", ho:"HO2 注文を受ける者", character:"", reading:"", image:"" },
    { status:"dropped", title:"カノヨ街", ho:"HO参番地の時計", character:"", reading:"", image:"" },
    { status:"dropped", title:"すみません、よくわかりません", ho:"HO3", character:"", reading:"", image:"" }
  ]
};
