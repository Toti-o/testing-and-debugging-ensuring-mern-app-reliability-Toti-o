// client/src/utils/performance.js
export const performanceMonitor = {
  startTime: null,
  
  startMeasurement(name) {
    this.startTime = performance.now();
    console.log(`🚀 Starting: ${name}`);
  },
  
  endMeasurement(name) {
    if (this.startTime) {
      const endTime = performance.now();
      const duration = endTime - this.startTime;
      console.log(`✅ Completed: ${name} in ${duration.toFixed(2)}ms`);
      
      // Log to analytics if duration is too long
      if (duration > 1000) {
        console.warn(`⚠️ Performance warning: ${name} took ${duration.toFixed(2)}ms`);
      }
    }
  }
};

// Usage in components
export const withPerformance = (componentName, WrappedComponent) => {
  return function WithPerformance(props) {
    React.useEffect(() => {
      performanceMonitor.startMeasurement(componentName);
      
      return () => {
        performanceMonitor.endMeasurement(componentName);
      };
    }, []);

    return <WrappedComponent {...props} />;
  };
};