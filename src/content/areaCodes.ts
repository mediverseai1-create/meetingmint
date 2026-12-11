// US area codes by state. Compiled by hand: new overlays are added regularly, so verify before relying on it.
const raw = `Alabama|C|205,251,256,334,659,938
Alaska|K|907
Arizona|Z|480,520,602,623,928
Arkansas|C|327,479,501,870
California|P|209,213,279,310,323,341,350,408,415,424,442,510,530,559,562,619,626,628,650,657,661,669,707,714,747,760,805,818,820,831,840,858,909,916,925,949,951
Colorado|M|303,719,720,970,983
Connecticut|E|203,475,860,959
Delaware|E|302
District of Columbia|E|202,771
Florida|E|239,305,321,352,386,407,448,561,656,689,727,754,772,786,813,850,863,904,941,954
Georgia|E|229,404,470,478,678,706,762,770,912,943
Hawaii|H|808
Idaho|M|208,986
Illinois|C|217,224,309,312,331,447,464,618,630,708,773,779,815,847,872
Indiana|E|219,260,317,463,574,765,812,930
Iowa|C|319,515,563,641,712
Kansas|C|316,620,785,913
Kentucky|E|270,364,502,606,859
Louisiana|C|225,318,337,504,985
Maine|E|207
Maryland|E|227,240,301,410,443,667
Massachusetts|E|339,351,413,508,617,774,781,857,978
Michigan|E|231,248,269,313,517,586,616,734,810,906,947,989
Minnesota|C|218,320,507,612,651,763,952
Mississippi|C|228,601,662,769
Missouri|C|314,417,557,573,636,660,816,975
Montana|M|406
Nebraska|C|308,402,531
Nevada|P|702,725,775
New Hampshire|E|603
New Jersey|E|201,551,609,640,732,848,856,862,908,973
New Mexico|M|505,575
New York|E|212,315,329,332,347,363,516,518,585,607,624,631,646,680,716,718,838,845,914,917,929,934
North Carolina|E|252,336,704,743,828,910,919,980,984
North Dakota|C|701
Ohio|E|216,220,234,283,326,330,380,419,440,513,567,614,740,937
Oklahoma|C|405,539,572,580,918
Oregon|P|458,503,541,971
Pennsylvania|E|215,223,267,272,412,445,484,570,610,717,724,814,835,878
Rhode Island|E|401
South Carolina|E|803,839,843,854,864
South Dakota|C|605
Tennessee|C|423,615,629,731,865,901,931
Texas|C|210,214,254,281,325,346,361,409,430,432,469,512,682,713,726,737,806,817,830,832,903,915,936,940,945,956,972,979
Utah|M|385,435,801
Vermont|E|802
Virginia|E|276,434,540,571,703,757,804,826,948
Washington|P|206,253,360,425,509,564
West Virginia|E|304,681
Wisconsin|C|262,414,534,608,715,920
Wyoming|M|307`;

const zones: Record<string, [string, string]> = {
  E: ["America/New_York", "Eastern"], C: ["America/Chicago", "Central"], M: ["America/Denver", "Mountain"], P: ["America/Los_Angeles", "Pacific"],
  Z: ["America/Phoenix", "Arizona"], K: ["America/Anchorage", "Alaska"], H: ["Pacific/Honolulu", "Hawaii"],
};
// Codes that sit in a different zone from most of their state.
const overrides: Record<string, string> = { "850": "E", "915": "M", "423": "E", "865": "E" };

export const states = raw.split("\n").map((line) => {
  const [name, z, codes] = line.split("|");
  return { name, slug: name.toLowerCase().replaceAll(" ", "-"), codes: codes.split(",").map((code) => {
    const [zone, label] = zones[overrides[code] ?? z];
    return { code, zone, label };
  }) };
});
export const allCodes = states.flatMap((s) => s.codes.map((c) => ({ ...c, state: s.name, slug: s.slug })));
export const localTime = (zone: string) => new Date().toLocaleTimeString("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" });
