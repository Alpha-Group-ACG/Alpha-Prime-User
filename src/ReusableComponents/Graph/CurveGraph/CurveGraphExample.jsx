import CurveGraph from "./CurveGraph"; // Adjust path as needed

const CurveGraphExample = () => {
  const dummySeries = [
    {
      name: "Balance",
      data: [
        12000, 15000, 14000, 17000, 21000, 19000, 23000, 25000, 24000, 26000,
        28000, 30000,
      ],
    },
  ];

  const dummyCategories = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return (
    <div
      style={{
        background: "transparent",
        padding: "20px",
        borderRadius: "8px",
      }}
    >
      <CurveGraph
        series={dummySeries}
        categories={dummyCategories}
        graphType="Income"
        barType="area"
      />
    </div>
  );
};

export default CurveGraphExample;
