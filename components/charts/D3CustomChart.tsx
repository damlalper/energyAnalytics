'use client';

import { useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import { Card, Spin } from 'antd';
import { TimeSeriesData } from '@/types/energy';
import styles from './D3CustomChart.module.scss';

interface D3CustomChartProps {
  data: TimeSeriesData[];
  loading?: boolean;
  title?: string;
}

export default function D3CustomChart({
  data,
  loading = false,
  title = 'Custom D3.js Energy Flow Chart',
}: D3CustomChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const processedData = useMemo(() => {
    return data.map(d => ({
      timestamp: new Date(d.timestamp),
      production: d.production,
      consumption: d.consumption,
      renewable: d.renewable,
      nonRenewable: d.nonRenewable,
    }));
  }, [data]);

  useEffect(() => {
    if (!svgRef.current || !tooltipRef.current || loading || processedData.length === 0) return;

    const svg = d3.select(svgRef.current);
    const tooltip = d3.select(tooltipRef.current);
    svg.selectAll('*').remove();

    // Set SVG background
    svg.style('background', 'transparent');

    // Get CSS variables for theming
    const computedStyle = getComputedStyle(document.documentElement);
    const textPrimary = computedStyle.getPropertyValue('--text-primary').trim() || 'rgba(0, 0, 0, 0.88)';
    const textSecondary = computedStyle.getPropertyValue('--text-secondary').trim() || 'rgba(0, 0, 0, 0.65)';
    const borderColor = computedStyle.getPropertyValue('--border-color').trim() || 'rgba(0, 0, 0, 0.15)';

    const margin = { top: 20, right: 80, bottom: 60, left: 80 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    // Create scales
    const xScale = d3
      .scaleTime()
      .domain(d3.extent(processedData, d => d.timestamp) as [Date, Date])
      .range([0, width]);

    const yMax = d3.max(processedData, d => Math.max(d.production, d.consumption)) || 0;
    const yScale = d3
      .scaleLinear()
      .domain([0, yMax * 1.1])
      .range([height, 0]);

    // Create axes
    const xAxis = d3.axisBottom(xScale).ticks(6).tickFormat(d3.timeFormat('%m/%d %H:%M') as any);
    const yAxis = d3.axisLeft(yScale).tickFormat(d => `${d} MWh`);

    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(xAxis)
      .selectAll('text')
      .style('text-anchor', 'end')
      .style('fill', textSecondary)
      .style('font-size', '11px')
      .attr('dx', '-.8em')
      .attr('dy', '.15em')
      .attr('transform', 'rotate(-45)');

    g.append('g')
      .call(yAxis)
      .selectAll('text')
      .style('fill', textSecondary)
      .style('font-size', '11px');

    // Style axis lines and ticks
    g.selectAll('.domain, .tick line')
      .style('stroke', borderColor);

    g.selectAll('.tick text')
      .style('fill', textSecondary);

    // Add axis labels
    g.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('y', 0 - margin.left)
      .attr('x', 0 - height / 2)
      .attr('dy', '1em')
      .style('text-anchor', 'middle')
      .style('fill', textPrimary)
      .style('font-size', '12px')
      .text('Energy (MWh)');

    g.append('text')
      .attr('transform', `translate(${width / 2}, ${height + margin.bottom - 10})`)
      .style('text-anchor', 'middle')
      .style('fill', textPrimary)
      .style('font-size', '12px')
      .text('Time');

    // Create line generators
    const productionLine = d3
      .line<typeof processedData[0]>()
      .x(d => xScale(d.timestamp))
      .y(d => yScale(d.production))
      .curve(d3.curveMonotoneX);

    const consumptionLine = d3
      .line<typeof processedData[0]>()
      .x(d => xScale(d.timestamp))
      .y(d => yScale(d.consumption))
      .curve(d3.curveMonotoneX);

    // Draw production line
    g.append('path')
      .datum(processedData)
      .attr('fill', 'none')
      .attr('stroke', '#00d4ff')
      .attr('stroke-width', 3)
      .attr('d', productionLine)
      .style('opacity', 0)
      .transition()
      .duration(1000)
      .style('opacity', 1);

    // Draw consumption line
    g.append('path')
      .datum(processedData)
      .attr('fill', 'none')
      .attr('stroke', '#ff6b35')
      .attr('stroke-width', 3)
      .attr('d', consumptionLine)
      .style('opacity', 0)
      .transition()
      .duration(1000)
      .style('opacity', 1);

    // Add dots for interaction
    const dots = g
      .selectAll('.dot')
      .data(processedData)
      .enter()
      .append('circle')
      .attr('class', 'dot')
      .attr('cx', d => xScale(d.timestamp))
      .attr('cy', d => yScale(d.production))
      .attr('r', 5)
      .attr('fill', '#00d4ff')
      .style('opacity', 0)
      .on('mouseover', function (event, d) {
        d3.select(this).attr('r', 6).style('opacity', 1);

        tooltip
          .style('opacity', 1)
          .style('left', `${event.pageX + 10}px`)
          .style('top', `${event.pageY - 10}px`)
          .html(`
            <div class="${styles.tooltipContent}">
              <strong>${d3.timeFormat('%Y-%m-%d %H:%M')(d.timestamp)}</strong><br/>
              Production: ${d.production.toLocaleString()} MWh<br/>
              Consumption: ${d.consumption.toLocaleString()} MWh<br/>
              Renewable: ${d.renewable.toLocaleString()} MWh<br/>
              Non-Renewable: ${d.nonRenewable.toLocaleString()} MWh
            </div>
          `);
      })
      .on('mouseout', function () {
        d3.select(this).attr('r', 4).style('opacity', 0.6);
        tooltip.style('opacity', 0);
      })
      .transition()
      .duration(1000)
      .style('opacity', 0.6);

    // Add legend
    const legend = g
      .append('g')
      .attr('transform', `translate(${width - 150}, 20)`);

    const legendData = [
      { label: 'Production', color: '#00d4ff' },
      { label: 'Consumption', color: '#ff6b35' },
    ];

    legendData.forEach((item, i) => {
      const legendRow = legend
        .append('g')
        .attr('transform', `translate(0, ${i * 25})`);

      legendRow
        .append('line')
        .attr('x1', 0)
        .attr('x2', 20)
        .attr('y1', 0)
        .attr('y2', 0)
        .attr('stroke', item.color)
        .attr('stroke-width', 2);

      legendRow
        .append('text')
        .attr('x', 25)
        .attr('y', 0)
        .attr('dy', '0.35em')
        .style('fill', textPrimary)
        .style('font-size', '12px')
        .text(item.label);
    });

    // Handle resize
    const handleResize = () => {
      if (!svgRef.current) return;
      const newWidth = svgRef.current.clientWidth - margin.left - margin.right;
      xScale.range([0, newWidth]);
      // Redraw would be needed, but for simplicity we'll just update the viewBox
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [processedData, loading]);

  return (
    <Card title={title} className={styles.chartCard}>
      {loading ? (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      ) : (
        <>
          <svg ref={svgRef} className={styles.svg} viewBox="0 0 800 400" preserveAspectRatio="xMidYMid meet" />
          <div ref={tooltipRef} className={styles.tooltip} />
        </>
      )}
    </Card>
  );
}
