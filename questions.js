export const questions = [
["capitals","What is the capital of Switzerland?","Bern","Zurich","Geneva","Basel","Bern is Switzerland's federal city."],
["capitals","What is the capital of Canada?","Ottawa","Toronto","Vancouver","Montreal","Ottawa is in Ontario, near the Quebec border."],
["capitals","What is the capital of Australia?","Canberra","Sydney","Melbourne","Perth","Canberra was chosen as a compromise between Sydney and Melbourne."],
["capitals","What is the capital of Japan?","Tokyo","Kyoto","Osaka","Nagoya","Tokyo is on Honshu."],
["capitals","What is the capital of Kenya?","Nairobi","Mombasa","Kisumu","Nakuru","Nairobi lies in the Kenyan highlands."],
["capitals","What is the capital of Brazil?","Brasilia","Rio de Janeiro","Sao Paulo","Salvador","Brasilia became the capital in 1960."],
["capitals","What is the capital of Portugal?","Lisbon","Porto","Faro","Braga","Lisbon sits on the Tagus estuary."],
["capitals","What is the capital of Mongolia?","Ulaanbaatar","Erdenet","Darhan","Khovd","Ulaanbaatar is Mongolia's largest city."],
["continents","Which continent contains the Atacama Desert?","South America","Africa","Asia","Australia","The Atacama is mainly in northern Chile."],
["continents","Which continent contains the Alps?","Europe","Asia","Africa","South America","The Alps cross several European countries."],
["continents","Which continent contains the Sahara?","Africa","Asia","Europe","Australia","The Sahara covers much of northern Africa."],
["continents","Which continent contains the Mekong River?","Asia","Africa","Europe","North America","The Mekong flows through mainland Southeast Asia."],
["continents","Which continent contains the Great Lakes?","North America","South America","Europe","Africa","The Great Lakes straddle Canada and the United States."],
["continents","Which continent contains the Andes?","South America","Europe","Asia","Africa","The Andes run down western South America."],
["continents","Which continent contains the Gobi Desert?","Asia","Africa","Australia","Europe","The Gobi spans Mongolia and China."],
["continents","Which continent contains the Serengeti?","Africa","Asia","South America","Australia","The Serengeti is in eastern Africa."],
["physical","Which ocean is the largest?","Pacific","Atlantic","Indian","Arctic","The Pacific covers more area than any other ocean."],
["physical","Which river flows through Egypt?","Nile","Danube","Amazon","Rhine","The Nile flows north to the Mediterranean."],
["physical","Which mountain is the highest above sea level?","Mount Everest","K2","Denali","Kilimanjaro","Everest stands on the Nepal–China border."],
["physical","Which sea lies between Europe and northern Africa?","Mediterranean","Caribbean","Baltic","Red Sea","The Mediterranean connects to the Atlantic through Gibraltar."],
["physical","Which ocean lies between Africa and Australia?","Indian","Pacific","Atlantic","Arctic","The Indian Ocean borders eastern Africa and western Australia."],
["physical","What imaginary line is at zero degrees latitude?","Equator","Prime Meridian","Tropic of Cancer","Arctic Circle","The equator divides Earth into northern and southern hemispheres."],
["physical","Which river flows through Paris?","Seine","Rhine","Thames","Po","The Seine flows through northern France."],
["physical","Which strait separates mainland Spain from Morocco?","Gibraltar","Bering","Bosporus","Hormuz","The Strait of Gibraltar links the Atlantic and Mediterranean."]
];
export function shuffle(items, random=Math.random){const out=[...items];for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
export function makeQuiz(topic,random=Math.random){return shuffle(questions.filter(q=>topic==="all"||q[0]===topic),random).slice(0,8).map(([category,prompt,answer,...rest])=>({category,prompt,answer,choices:shuffle([answer,...rest.slice(0,3)],random),explanation:rest[3]}))}
