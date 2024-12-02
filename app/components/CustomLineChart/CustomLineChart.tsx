import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

const screenWidth = Dimensions.get("window").width;

interface Dataset {
  data: number[];
  color: (opacity?: number) => string;
  strokeWidth: number;
}

interface CustomLineChartProps {
  datasets: Dataset[];
  labels: string[];
  withShadow: boolean;
  chartWidth?: number;
  chartHeight?: number;
  yAxisSuffix?: string;
  customChartStyle?: any;
  customChartConfig?: any;
  yAxisLabel?: string;
}

const defaultChartConfig = {
  backgroundColor: "#f5f5f5",
  backgroundGradientFrom: "#ffffff",
  backgroundGradientTo: "#ffffff",
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
  propsForBackgroundLines: {
    stroke: "#e0e0e0", // Color for grid lines
    strokeWidth: 1, // Line thickness
    strokeDasharray: "", // Solid horizontal lines (use '4 4' for dashed)
  },
  propsForDots: {
    r: "2.5", // Adjust this to make dots smaller (e.g., '4' for larger dots)
  },
  fillShadowGradientOpacity: 0.05, // Opacity for the shaded area
  fillShadowGradientFrom: "#82caff", // Start color of the shaded area
  fillShadowGradientTo: "#82caff80",
};

export const CustomLineChart = (props: CustomLineChartProps) => {
  const {
    datasets = [],
    labels = [],
    withShadow = false,
    chartWidth = screenWidth - 32,
    chartHeight = 220,
    yAxisSuffix = "",
    yAxisLabel = "",
    customChartStyle = {},
    customChartConfig = defaultChartConfig,
  } = props;
  return (
    <LineChart
      data={{
        labels: labels,
        datasets: datasets,
      }}
      width={chartWidth}
      height={chartHeight}
      yAxisLabel={yAxisLabel}
      yAxisSuffix={yAxisSuffix}
      yAxisInterval={1}
      chartConfig={customChartConfig}
      withShadow={withShadow}
      withVerticalLines={false}
      style={customChartStyle}
    />
  );
};
