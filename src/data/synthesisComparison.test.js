import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { difference, equalQuoteSavings, groups, marks, percent, productIds, products, seatImpact } from "./synthesisComparison.ts";

describe("same-job percentage comparisons", () => {
  test("the competing quote is the baseline", () => {
    assert.equal(difference("cost", "75", "100"), -25);
    assert.equal(difference("cost", "100", "80"), 25);
    assert.equal(difference("cost", "0", "80"), -100);
    assert.equal(difference("found", "12", "10"), 20);
    assert.equal(difference("found", "10", "10"), 0);
  });
  test("elapsed time and throughput have different denominators", () => {
    assert.equal(difference("time", "30", "60"), -50);
    assert.equal(difference("speed", "30", "60"), 100);
    assert.equal(difference("speed", "60", "30"), -50);
  });
  test("incomplete and invalid entries never produce a result", () => {
    for (const key of ["time", "cost", "found", "speed"]) {
      for (const pair of [["", "2"], [" ", "2"], ["3", ""], ["2", "0"], ["-1", "1"], ["1", "-2"], ["Infinity", "1"], ["1", "NaN"]]) {
        assert.equal(difference(key, ...pair), null);
      }
    }
    assert.equal(difference("found", "0.5", "1"), null);
    assert.equal(difference("time", "0", "1"), null);
    assert.equal(difference("speed", "0", "1"), null);
    assert.equal(percent(-0.003), "<0.1%");
    assert.equal(percent(0), "0%");
  });
  test("fee impact isolates seat charges from workload", () => {
    assert.equal(seatImpact(products.av.perSeat, 100), 0);
    assert.equal(seatImpact(products.bluebeam.perSeat, 100), 100);
    assert.equal(equalQuoteSavings(0), 0);
    assert.equal(equalQuoteSavings(100), 50);
    assert.equal(percent(equalQuoteSavings(200)), "66.7%");
  });
});

describe("documented feature coverage", () => {
  const rows = groups.flatMap(group => group.rows);
  test("every row covers every tool and unknowns stay distinct", () => {
    for (const row of rows) {
      assert.deepEqual(Object.keys(row.status).sort(), [...productIds].sort());
      for (const key of productIds) assert.ok(marks[row.status[key]]);
    }
    assert.notEqual(marks.no.symbol, marks.unknown.symbol);
    assert.equal(marks.yes.symbol, "✓");
    assert.equal(marks.no.symbol, "×");
  });
  test("both tools support RFI creation, assignment and follow-up", () => {
    for (const label of ["Create an RFI draft", "Assign RFIs and follow up", "Track RFI due dates"]) {
      const row = rows.find(r => r.label === label);
      assert.deepEqual([row.status.av, row.status.procore], ["yes", "yes"]);
    }
  });
  test("measured beta checks stay qualified and separate from visual overlays", () => {
    for (const label of ["Check installations against PDF requirements", "Flag deviations as trackable issues", "Check installed work against schedule targets"]) {
      const row = rows.find(r => r.label === label);
      assert.deepEqual([row.status.av, row.status.procore], ["beta", "unknown"]);
    }
  });
  test("restricted workflows are qualified at the point of comparison", () => {
    assert.equal(rows.find(r => r.label === "Work with point clouds").status.av, "beta");
    assert.equal(rows.find(r => r.label === "Compare scan and model").status.av, "beta");
    assert.equal(marks.beta.symbol, "✓");
    assert.equal(marks.beta.label, "Internal beta");
    assert.equal(rows.find(r => r.label === "Compare scan and model").status.procore, "visual");
    assert.equal(rows.find(r => r.label === "Read E57 without conversion").status.av, "no");
    assert.equal(rows.find(r => r.label === "Screen confidential work before upload").status.av, "conditional");
    assert.equal(rows.find(r => r.label === "AI drawing analysis").status.bluebeam, "preview");
  });
});
