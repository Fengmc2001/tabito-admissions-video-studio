// 分镜示例。场景起止时间与字幕使用全片秒数，小动画的 t 使用场景内秒数。
(() => {
  const table = document.createElement("canvas");
  table.width = 960;
  table.height = 384;
  const ctx = table.getContext("2d");

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, table.width, table.height);
  ctx.fillStyle = "#242426";
  ctx.font = "700 42px sans-serif";
  ctx.fillText("配分示例", 64, 92);
  ctx.fillStyle = "#EBEBE8";
  ctx.fillRect(64, 126, 832, 58);
  ctx.fillStyle = "#242426";
  ctx.font = "500 28px sans-serif";
  const columns = [84, 346, 542, 729];
  for (const [i, label] of ["组合", "科目 A", "科目 B", "合计"].entries()) {
    ctx.fillText(label, columns[i], 166);
  }
  for (const [row, values] of [["示例一", "80", "70", "150"], ["示例二", "75", "65", "140"]].entries()) {
    for (const [i, value] of values.entries()) {
      ctx.fillText(value, columns[i], 231 + row * 64);
    }
  }

  window.VIDEO = {
    total: 13.5,
    scenes: [
      {
        type: "hero",
        start: 0,
        end: 3.4,
        lines: ["一张表怎么看？", "先找<em>关键配分</em>"],
      },
      {
        type: "evidence",
        start: 3.4,
        end: 10,
        chip: "配分示例",
        img: table.toDataURL(),
        source: "演示数据",
        tag: "动效示例",
        select: { box: [64, 187, 832, 61], t: 1.5 },
        panel: {
          kind: "sum",
          t: 3.25,
          items: [{ label: "科目 A", value: 80 }, { label: "科目 B", value: 70 }],
          totalLabel: "合计",
        },
        ovAt: "below",
      },
      {
        type: "end",
        start: 10,
        end: 13.5,
        lines: ["<em>示例结束</em>"],
      },
    ],
    subs: [
      { start: 0.4, end: 3.2, text: "先在表里找到对应课程的配分。" },
      { start: 4, end: 7, text: "光标框选示例一所在的行。" },
      { start: 7.15, end: 9.8, text: "八十分加七十分，合计一百五十分。" },
    ],
  };
})();
