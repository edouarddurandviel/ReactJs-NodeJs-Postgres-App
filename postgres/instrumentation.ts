import { NodeSDK } from '@opentelemetry/sdk-node';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import {
  PeriodicExportingMetricReader,
} from '@opentelemetry/sdk-metrics';
import { diag, DiagConsoleLogger, DiagLogLevel } from '@opentelemetry/api';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import {
  OTLPMetricExporter,
} from '@opentelemetry/exporter-metrics-otlp-http';


diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.INFO);

// Tempo to collect trace
// Prometheus for metrics
// Loki for logs

const sdk = new NodeSDK({
    serviceName: 'postgres-api',
    traceExporter: new OTLPTraceExporter({ 
        url: 'http://localhost:4318/v1/traces',
    }),
    metricReaders: [
    new PeriodicExportingMetricReader({
      exporter: new OTLPMetricExporter({
        url: 'http://127.0.0.1:4318/v1/metrics',
      }),
      exportIntervalMillis: 10000,
    }),
    ],
    instrumentations: [getNodeAutoInstrumentations({
        '@opentelemetry/instrumentation-pino': {
            enabled: true,
        }
    })]
});

sdk.start();

console.log('OpenTelemetry has been initialized');

process.on('SIGTERM', async () => {
  await sdk.shutdown();
  process.exit(0);
});
