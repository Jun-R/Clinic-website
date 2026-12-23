import React from "react";
import ScrollReveal from "./ScrollReveal.jsx";

const REVIEWS = [
  {
    id: 42,
    author: "김만섭14",
    date: "2026.12.20",
    visit: "2번째 방문",
    content:
      "다른 권유 없이 빠르게원하는거만 해주셔서 만족하며 방문 중입니다감사합니다",
  },
  {
    id: 41,
    author: "이아아아",
    date: "2026.12.19",
    visit: "3번째 방문",
    content:
      "세번째 방문입니다. 과잉 진료없고 모두 편안하게 해주셔서 늘 편안합니다. 눈가 보톡스 효과 좋아서 꾸준히 받으려고요",
  },
  {
    id: 40,
    author: "허둥1",
    date: "2026.12.19",
    visit: "10번째 방문",
    content:
      "주기적으로 사각턱 보톡스 맞으러 방문하는 곳,과잉진료가 없어서 부담없고 항상 친절하세요~^^",
  },
  {
    id: 39,
    author: "한카피95",
    date: "2026.12.16",
    visit: "4번째 방문",
    content: "친절하시고 가격도 합리적이에요. 재방문의사 있습니다.",
  },
  {
    id: 38,
    author: "정은669",
    date: "2026.12.16",
    visit: "1번째 방문",
    content:
      "동네 입소문 듣고 찾은 병원인데 상담실장님도 친절 하시고 시술 받기전 사용하는 주사약도 확인 해 주셔서 맘 편하게 믿고 시술 받을수 있었어요.다른 시술 필요할때 재방문 의사 100%",
  },
  {
    id: 37,
    author: "쏭쏭4446",
    date: "2026.12.15",
    visit: "10번째 방문",
    content:
      "보톡스 항상 여기서 맞고 있습니다! 원장님과 직원분들 모두 친절하고 가격도 좋아요 벌써 몇번째 방문인지 모르겠네요ㅋㅋㅋ다른 관리도 함께 받고 있는데 늘 만족합니다!!",
  },
  {
    id: 36,
    author: "화르나8",
    date: "2026.12.15",
    visit: "2번째 방문",
    content: "2차 보톡스 맞으러 왔습니다 결과가 좋아서 다시 왔습니다",
  },
  {
    id: 35,
    author: "럽브밍",
    date: "2026.12.15",
    visit: "7번째 방문",
    content:
      "오늘도 리니어펌 받구 사각턱 보톡스도 같이 받았어용시술 후에 관리도 너무 꼼꼼하게 잘해주셔서 항상 만족하고 갑니다감사합니다 🩷",
  },
  {
    id: 34,
    author: "tofrehppy",
    date: "2026.12.14",
    visit: "2번째 방문",
    content:
      "두번째 방문했어요. 오늘은 리쥬란 아이와 미간쪽 보톡스 같이했는데, 역시나 선생님 실장님 관리사분들 친절하셨고 생각보다 아프지도 않아서 대만족^^ 또 방문하겠습니다~",
  },
  {
    id: 33,
    author: "신여니",
    date: "2026.12.14",
    visit: "1번째 방문",
    content: "추천 받고 왔는데 친절하고 꼼꼼해요",
  },
  {
    id: 32,
    author: "woohaha777",
    date: "2026.12.14",
    visit: "3번째 방문",
    content: "항상잘이용하고있습니다 친절하시고 너무좋아요~",
  },
  {
    id: 31,
    author: "psy5043",
    date: "2026.12.13",
    visit: "1번째 방문",
    content:
      "아들 친구 엄마 소개로 방문했습니다.미간주름 깊게지면 지우기 힘들다해서 ㅎㅎ분위기 편하고 친절하셔서 마음편히 다녀갑니다~종종 들러야겠어요.",
  },
  {
    id: 30,
    author: "oo****",
    date: "2026.12.12",
    visit: "3번째 방문",
    content:
      "보톡스 시술로 방문했어요.가격도 저렴하고 친절해서 다음에 또 방문하겠습니다.",
  },
  {
    id: 29,
    author: "Violettraveller",
    date: "2026.12.09",
    visit: "5번째 방문",
    content:
      "포텐자 4차 + 이미/미간/콧등 보톡스 맞았어요!오늘도 꼼꼼히 봐주셔서 감사합니다~~~~~~!!!!포텐자는 받을 때마다 꼼꼼하게 시술해 주시고, 시술 후 관리까지 만족스러웠어요. 통증은 조금 있지만 효과를 기대하며 꾹 참기 🤪이마 보톡스도 자연스럽게 잘 맞았고, 전체적으로 원장님부터 관리 선생님들까지 친절하고 편안하게 케어해 주셔서 좋았습니다.꾸준히 믿고 방문하고있습니다!!!!",
  },
  {
    id: 28,
    author: "최강난시",
    date: "2026.12.09",
    visit: "1번째 방문",
    content:
      "간호사 선생님들이랑 의사선생님 전부 친절하시고 침샘보톡스 맞으려고 왔는데 상담 자세히 해주시고 필요한 것만 추천해주셔서 잘맞고 왔습니당 이벤트 가격으로 저렴하게 했어요 추천합니당☺️👍",
  },
  {
    id: 27,
    author: "won****",
    date: "2026.12.09",
    visit: "5번째 방문",
    content:
      "이마, 미간, 사각턱 보톡스 시술을 받았어요. 주기적으로 방문하고 있는데 원장님과 직원분들 모두 항상 친절하시고 시술도 꼼꼼하게 해주셔서 매번 만족하고 있습니다. 편안한 분위기에서 부담 없이 시술받을 수 있어서 좋아요. 앞으로도 꾸준히 방문할 예정입니다.",
  },
  {
    id: 26,
    author: "sin****",
    date: "2026.12.09",
    visit: "3번째 방문",
    content:
      "피부가 건조해서 리쥬란 설명듣고 리쥬란HB맞았어요.마취크림 마르고 해서인지 덜아프고 시술실력이 좋으셔서 금방 맞았네요~모두 친철하게 잘 해주셨구요.효과보고또 방문할께요^^",
  },
  {
    id: 25,
    author: "에이원민턴위례",
    date: "2026.12.08",
    visit: "3번째 방문",
    content: "주기적으로 와서 보톡스 및 관리해요-!친절하시고 주차가 편합니다",
  },
  {
    id: 24,
    author: "syndromephb",
    date: "2026.12.08",
    visit: "2번째 방문",
    content:
      "원장님 넘 잘 봐주셔서 2번째 방문했습니다! 👍🏻친절한 실장님까지 - 또 예약하고 갑니다 ! !",
  },
  {
    id: 23,
    author: "zizibe7656",
    date: "2026.12.08",
    visit: "1번째 방문",
    content:
      "준비부터 시술과 마무리까지너무만족스러웠어요무섭지않게 진동기와 인형도 주시다니 감동이요친절하고 정성껏해주셔서 감사합니다 재방문하겠습니다",
  },
  {
    id: 22,
    author: "luc****",
    date: "2026.10.06",
    visit: "1번째 방문",
    content:
      "평일 낮에 방문해서 그런지 여유있게 진료 받았어요!\n상담해주시는 분도 너무 친절하고 원장님도 꼼꼼히 잘 진료해주셔서 좋았어요.\n동네에 이런곳이 있는지 알았으면 진작 여기올걸 ㅠㅠ\n그동안 강남으로 왔다갔다하느라 귀찮았는디..\n주차도 되고 정말 좋아요",
  },
  {
    id: 21,
    author: "rod****",
    date: "2026.10.05",
    visit: "3번째 방문",
    content:
      "재재방문입니다! 턱이랑 미간 보톡스 맞으러 왔어요\n공휴일에도 진료 가능하니까 편하고 좋아요bb",
  },
  {
    id: 20,
    author: "유림27",
    date: "2026.10.05",
    visit: "1번째 방문",
    content:
      "미간 주름이 고민되어 방문했는데, 상담실장님께서 전체적인 피부 상태까지 꼼꼼하게 체크해주시고 제 피부에 맞는 시술을 추천해주셔서 많은 도움이 됐어요.\n가격도 합리적이고 상담부터 전반적인 과정까지 만족스러워서 기분 좋게 다녀왔습니다. 😊",
  },
  {
    id: 19,
    author: "zim****",
    date: "2026.10.05",
    visit: "3번째 방문",
    content:
      "진료가 깔끔하고 보톡스 만족해요. 선생님이 의견주셔서 부위 조절하고 하니까 자연스러워요",
  },
  {
    id: 18,
    author: "kim****",
    date: "2026.10.04",
    visit: "5번째 방문",
    content:
      "항상 잘 이용하는 피부과입니다\n가격도 합리적이고 필요한 시술만 딱 추천해주시고 그게 딱좋아요~~\n조만간 또 방문 예정입니다:)",
  },
  {
    id: 17,
    author: "jyy****",
    date: "2026.10.03",
    visit: "8번째 방문",
    content:
      "방문 한지 벌써 몇 년째인지 모르겠어요. 저렴하고 합리적인 가격에 꼼꼼한 선생님이 보톡스 놔 주셔서 너무 좋아요.",
  },
  {
    id: 16,
    author: "kan****",
    date: "2026.10.03",
    visit: "4번째 방문",
    content:
      "여러 차례 보톡스 맞고 있어요! 부위별 자극없이 놔주셔서 늘 이용하고 있습니다.",
  },
  {
    id: 15,
    author: "파프리카2",
    date: "2026.10.02",
    visit: "3번째 방문",
    content:
      "보톡스랑 스킨바이브 시술했어요. 건조함, 모공, 팔자 고민 있었는데 시술 받자마자 개선된 게 보여요! 대박입니당ㅋㅋㅋㅋㅋ 그리고 진짜 안아파요!ㅠㅠ 보톡스보다도 안아픈듯요.\n주사 시술 엄청 무서워하는데 안심시켜주시고, 시술 설명도 상세히 해주셔서 감사했어용. 앞으로 효과가 보인다고 하니 엄청 기대됩니당👍",
  },
  {
    id: 14,
    author: "소금빵두",
    date: "2026.09.30",
    visit: "7번째 방문",
    content:
      "친절하게 응대해주시고\n진료도 잘 봐주셔서\n잘 아용하고 있습니다!",
  },
  {
    id: 13,
    author: "sou****",
    date: "2026.09.27",
    visit: "7번째 방문",
    content:
      "원래 자주 다니던 피부과인데, 이번에는 볼 모공 때문에 리쥬란 맞으러 갔다가 원장님 추천으로 스킨바이브 받았어요!\n\n생각보다 만족도가 정말 높았어요\n피부가 촉촉하고 매끈해지면서 피부결도 좋아지고, 볼 모공도 전보다 덜 도드라져 보여요\n무엇보다 원장님 손주사 기술이 정말 좋으셔서 꼼꼼하고 편하게 받을 수 있었어요😊\n\n제 피부 상태에 맞춰 시술 추천해주신 것도 좋았고, 역시 믿고 다니는 병원이라 이번에도 만족했어요 :)",
  },
  {
    id: 12,
    author: "sarah0419",
    date: "2026.08.26",
    visit: "2번째 방문",
    content:
      "원장님 너무 친절하시고 보톡스 꼭 직접 보여주신 후 시술해주십니다! 그래서 항상 여기로 와요 ㅎㅎ",
  },
  {
    id: 11,
    author: "djwldud",
    date: "2026.08.26",
    visit: "2번째 방문",
    content:
      "우리동네에 드디어 정착할 수 있는 병원이 있어서 너무 좋아요ㅎ 너무 친절하시고 의사선생님 손기술이 좋으셔서 오늘도 만족하고 갑니다:)",
  },
  {
    id: 10,
    author: "nam****",
    date: "2026.08.25",
    visit: "4번째 방문",
    content: "좋아요",
  },
  {
    id: 9,
    author: "ehd****",
    date: "2026.08.24",
    visit: "4번째 방문",
    content:
      "보톡스 맞으러 오는데 항상 친절하시고 안 아프시게 놔주셔서 너무 좋아요~~ 강추입니다!",
  },
  {
    id: 8,
    author: "ks****",
    date: "2026.08.24",
    visit: "3번째 방문",
    content:
      "재방문이에요 !!\n다른 곳에서 효과를 잘 못보던 저에게 신세계를 찾아준 보석같은 곳입니다,, 보톡스 맞으실 분들은 모두 여기로 오세요. 꼼꼼하시고 효과 너무 좋아요 💖",
  },
  {
    id: 7,
    author: "bos****",
    date: "2026.08.24",
    visit: "9번째 방문",
    content: "항상 친절하고 꼼꼼한 진료 감사합니다.",
  },
  {
    id: 6,
    author: "요도가와",
    date: "2026.08.22",
    visit: "4번째 방문",
    content: "보톡스 리쥬란HB 시술했어요 , 친절하시고 별로 안아파요^^",
  },
  {
    id: 5,
    author: "Jimin Sohn",
    date: "2026.08.22",
    visit: "5번째 방문",
    content: "친절하게 상담해주시고 저렴한 가격에 할 수있어요",
  },
  {
    id: 4,
    author: "Bella72",
    date: "2026.08.17",
    content: "예약하고 가서 대기 없이 진행했어요 친절하시고 꼼꼼하게 봐주십니다~ 재방문의향있음",
  },
  {
    id: 3,
    author: "갱갱이이8",
    date: "2026.08.17",
    content:
      "집 앞이라 항상 궁금했는데 후기가 좋아서 왔습니다.\n집 1분 거리고, 가격도 저렴하고\n의사선생님도 매우 유쾌하셔서 좋습니다!!!\n다음에 또 오겠습니당 🙂",
  },
  {
    id: 2,
    author: "깊은마당",
    date: "2026.08.16",
    content:
      "원장님을 비롯해서 모든 분들이 친절하세요.\n위치만 가깝다면 매번 와서 시술받고 싶어요\n원징님 손주사 정말 꼼꼼하게 놔주세요\n예약 할까말까 망설이시는 분들 하루 빨리 하시는게 본인들한테 이로우세요.\n원장님. 실장님을 비롯해서 모든 직원분들 모두 건강하세요",
  },
  {
    id: 1,
    author: "wmf****",
    date: "2026.08.16",
    content:
      "2년째 너무 잘 다니고 있습니다.\n주말에도 열어서 너무 좋습니다!",
  },
];

function ReviewRow({ reviews, rowKey }) {
  // Exactly two copies: .scrolling-banner moves by -50%, which is one full copy,
  // so the end of the animation looks identical to its start.
  const loop = [...reviews, ...reviews];

  return (
    <div className="relative overflow-hidden rounded-xl">
      <div className="scrolling-banner gap-4 pr-4 flex">
        {loop.map((review, index) => (
          <article
            key={`${rowKey}-${review.id}-${index}`}
            aria-hidden={index >= reviews.length ? true : undefined}
            className="
              w-[280px] sm:w-[320px]
              flex-shrink-0
              flex flex-col gap-3
              p-4
              border border-gray-100 rounded-2xl bg-gray-50/50
              dark:border-white/10 dark:bg-white/5
            "
          >
            <div className="flex flex-col flex-1">
              <div className="flex justify-between items-end mb-2">
                <div className="flex flex-col">
                  <span className="font-semibold">{review.author}</span>
                  {review.visit && (
                    <span className="text-xs opacity-50">{review.visit}</span>
                  )}
                </div>
                <span className="text-xs opacity-60">{review.date}</span>
              </div>

              <p className="text-sm leading-relaxed opacity-80 line-clamp-4 whitespace-pre-wrap">
                "{review.content}"
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function Review() {
  const row1 = REVIEWS.slice(0, 13);
  const row2 = REVIEWS.slice(13, 28);
  const row3 = REVIEWS.slice(28, 42);

  return (
    <section id="reviews" className="scroll-mt-20">
      <ScrollReveal dir="up">
        <div className="card p-4 sm:p-6">
          <h2 className="text-xl font-semibold mb-3">미톡스 후기</h2>

          <div className="flex flex-col gap-4">
            <ReviewRow reviews={row1} rowKey="top" />
            <ReviewRow reviews={row2} rowKey="middle" />
            <ReviewRow reviews={row3} rowKey="bottom" />
          </div>

          <div className="mt-6 text-center border-t border-gray-100 dark:border-white/10 pt-6">
            <a
              href="https://map.naver.com/p/entry/place/1225820706?c=15.00,0,0,0,dh&placePath=/review?additionalHeight=76&fromPanelNum=1&locale=ko&svcName=map_pcv5&timestamp=202601311550&additionalHeight=76&timestamp=202601311550&locale=ko&svcName=map_pcv5&fromPanelNum=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-green-600 font-medium hover:underline bg-green-50 px-4 py-2 rounded-full border border-green-100 transition-colors hover:bg-green-100"
            >
              네이버 지도에서 더 많은 후기 보기 →
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
