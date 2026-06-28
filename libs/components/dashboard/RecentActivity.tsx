// components/RecentActivity.tsx
import React from 'react';
import { RecentActivityItem } from '../../types/dashboard/dashboard';

interface RecentActivityProps {
  items: RecentActivityItem[];
}

export default function RecentActivity({ items }: RecentActivityProps) {
  return (
    <div className="sectionCard">
      <h3 className="sectionCardTitle">Recent Activity</h3>

      {items.length === 0 ? (
        <p className="emptyActivity">No recent activity yet.</p>
      ) : (
        <div className="activityList">
          {items.map((item) => (
            <div className="activityItem" key={item.id}>
              <span className="activityDot" />
              <div>
                <p className="activityMessage">{item.message}</p>
                <p className="activityTimestamp">{item.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
