// useDashboardData.js - Custom hooks for dashboard data fetching -> 
import { useState, useEffect } from 'react';
import { dashboardApi } from './api';

// Hook for dashboard statistics
export const useDashboardStats = () => {
  const [stats, setStats] = useState({
    pending_cases: 0,
    total_cases: 0,
    recent_cases: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await dashboardApi.getDashboardStats();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return { stats, loading, error, refetch: () => window.location.reload() };
};

// Hook for cases list
export const useCases = (skip = 0, limit = 100) => {
  const [cases, setCases] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        setLoading(true);
        const data = await dashboardApi.getCases(skip, limit);
        setCases(data.cases);
        setTotal(data.total);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, [skip, limit]);

  return { cases, total, loading, error, refetch: () => window.location.reload() };
};

// Hook for single case data
export const useCase = (caseId) => {
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!caseId) return;

    const fetchCase = async () => {
      try {
        setLoading(true);
        const data = await dashboardApi.getCase(caseId);
        setCaseData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCase();
  }, [caseId]);

  return { caseData, loading, error };
};

// Hook for AI triage data
export const useAiTriage = (caseId) => {
  const [triageData, setTriageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!caseId) return;

    const fetchTriage = async () => {
      try {
        setLoading(true);
        const data = await dashboardApi.getCaseAiTriage(caseId);
        setTriageData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTriage();
  }, [caseId]);

  return { triageData, loading, error };
};