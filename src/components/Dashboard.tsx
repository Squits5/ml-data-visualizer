import React from 'react';

export const Dashboard: React.FC = () => {
    return (
        <div className="dashboard">
            <h1>ML Data Visualizer</h1>
            <div className="chart-container">
                {/* D3 chart will be rendered here */}
            </div>
        </div>
    );
};
