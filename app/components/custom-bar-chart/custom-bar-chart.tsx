import React from "react";
import { Dimensions } from "react-native";
import { BarChart } from "react-native-chart-kit";
import { styles } from "./custom-bar-chart.styles";

const screenWidth = Dimensions.get("window").width;

interface Dataset {
  data: number[];
}

interface CustomBarChartProps {
  datasets: Dataset[];
  labels: string[];
  customChartConfig?: any;
  chartWidth?: number;
  chartHeight?: number;
  showBarTops?: boolean;
  verticalLabelRotation?: number;
  customChartStyle?: any;
  segments?: number;
  yAxisLabel?: string;
  yAxisSuffix?: string;
}

const DEFAULT_CHART_CONFIG = {
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#ffffff",
  color: (opacity = 1) => `rgba(34, 128, 176, 1)`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  barPercentage: 0.3,
  decimalPlaces: 0,
  fillShadowGradient: `rgba(34, 128, 176, 1)`, // Solid dark blue for bar fill
  fillShadowGradientOpacity: 1, // Ensure it's fully opaque
  propsForBackgroundLines: {
    stroke: "#e0e0e0", // Color for grid lines
    strokeWidth: 1, // Line thickness
    strokeDasharray: "4 4", // Solid horizontal lines (use '4 4' for dashed)
  },
};

export const CustomBarChart = (props: CustomBarChartProps) => {
  const {
    datasets,
    labels,
    chartWidth = screenWidth - 50,
    chartHeight = 220,
    customChartConfig = DEFAULT_CHART_CONFIG,
    showBarTops = false,
    verticalLabelRotation = 0,
    customChartStyle = {},
    segments = 2,
    yAxisLabel = "",
    yAxisSuffix = ""
  } = props;
  return (
    <>
      <BarChart
        data={{ labels, datasets }}
        width={chartWidth}
        height={chartHeight}
        yAxisSuffix={yAxisSuffix}
        fromZero={true}
        yAxisLabel={yAxisLabel}
        segments={segments}
        chartConfig={customChartConfig}
        showBarTops={showBarTops}
        verticalLabelRotation={verticalLabelRotation}
        style={customChartStyle}
      />
      {/* Rounded Tops Overlay */}
      {/* <View style={styles.overlayContainer}>
        {datasets[0].data.map((value, index) => (
          <View
            key={index}
            style={[
              styles.roundedBar,
              { 
                marginLeft: 60,
                left: `${index * 15 + 10}%`, // Dynamically position rounded caps
                width: `${2.8}%`,
                height: `${(value / 100) * 100}%`,
              },
            ]}
          />
        ))}
      </View> */}
    </>
  );
};
