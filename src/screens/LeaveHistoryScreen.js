import React, { useState, useMemo, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import CustomHeader from "../components/CustomHeader";
import Icon from "react-native-vector-icons/MaterialIcons";

// SAMPLE DATA (you can replace this with API results)
const HISTORY = [
  { id: "1", type: "Casual Leave", date: "2025-09-10", status: "Approved", year: 2025 },
  { id: "2", type: "Sick Leave", date: "2025-08-03", status: "Rejected", year: 2025 },
  { id: "3", type: "Privilege Leave", date: "2025-08-01", status: "Pending", year: 2025 },
  { id: "4", type: "Sick Leave", date: "2025-07-22", status: "Approved", year: 2025 },
  { id: "5", type: "Casual Leave", date: "2025-07-10", status: "Pending", year: 2025 },
  { id: "6", type: "Casual Leave", date: "2025-06-02", status: "Rejected", year: 2025 },
  { id: "7", type: "Privilege Leave", date: "2024-12-12", status: "Approved", year: 2024 },
  { id: "8", type: "Casual Leave", date: "2024-11-21", status: "Approved", year: 2024 },
  { id: "9", type: "Casual Leave", date: "2025-09-10", status: "Approved", year: 2025 },
  { id: "10", type: "Sick Leave", date: "2025-08-03", status: "Rejected", year: 2025 },
  { id: "11", type: "Privilege Leave", date: "2025-08-01", status: "Pending", year: 2025 },
  { id: "12", type: "Sick Leave", date: "2025-07-22", status: "Approved", year: 2025 },
  { id: "13", type: "Casual Leave", date: "2025-07-10", status: "Pending", year: 2025 },
  { id: "14", type: "Casual Leave", date: "2025-06-02", status: "Rejected", year: 2025 },
  { id: "15", type: "Privilege Leave", date: "2024-12-12", status: "Approved", year: 2024 },
  { id: "16", type: "Casual Leave", date: "2024-11-21", status: "Approved", year: 2024 },
  // imagine here 1000+ more records...
];

const PAGE_SIZE = 20; // how many rows per page

export default function LeaveHistoryScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [page, setPage] = useState(1);
  const [displayedData, setDisplayedData] = useState([]);

  const types = ["ALL", "Casual Leave", "Sick Leave", "Privilege Leave"];
  const statuses = ["ALL", "Approved", "Pending", "Rejected"];
  const years = ["ALL", 2025, 2024];

  const getStatusColor = (status) => {
    switch (status) {
      case "Approved":
        return "#2E7D32";
      case "Rejected":
        return "#C62828";
      case "Pending":
        return "#EF6C00";
      default:
        return "#555";
    }
  };

  // Apply all filters + search + date range
  const filteredData = useMemo(() => {
    return HISTORY.filter((item) => {
      const matchesSearch = item.type
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        selectedType === "ALL" ? true : item.type === selectedType;

      const matchesStatus =
        selectedStatus === "ALL" ? true : item.status === selectedStatus;

      const matchesYear =
        selectedYear === "ALL" ? true : item.year === selectedYear;

      const matchesFrom =
        fromDate === "" ? true : new Date(item.date) >= new Date(fromDate);

      const matchesTo =
        toDate === "" ? true : new Date(item.date) <= new Date(toDate);

      return (
        matchesSearch &&
        matchesType &&
        matchesStatus &&
        matchesYear &&
        matchesFrom &&
        matchesTo
      );
    });
  }, [search, selectedType, selectedStatus, selectedYear, fromDate, toDate]);

  // Reset pagination whenever filters/search change
  useEffect(() => {
    setPage(1);
    setDisplayedData(filteredData.slice(0, PAGE_SIZE));
  }, [filteredData]);

  const loadMore = () => {
    // if already loaded everything, do nothing
    if (page * PAGE_SIZE >= filteredData.length) return;

    const start = page * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    const nextBatch = filteredData.slice(start, end);

    setDisplayedData((prev) => [...prev, ...nextBatch]);
    setPage((prev) => prev + 1);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View>
        <Text style={styles.typeText}>{item.type}</Text>
        <Text style={styles.dateText}>{item.date}</Text>
      </View>

      <View
        style={[
          styles.statusChip,
          { backgroundColor: getStatusColor(item.status) + "22" },
        ]}
      >
        <Text
          style={[styles.statusText, { color: getStatusColor(item.status) }]}
        >
          {item.status}
        </Text>
      </View>
    </View>
  );

  const ListHeader = () => (
    <View>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#999" />
        <TextInput
          placeholder="Search by leave type..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          placeholderTextColor="#999"
        />
      </View>

      {/* FILTER ROW 1 – TYPE */}
      <Text style={styles.filterHeading}>Leave Type</Text>
      <View style={styles.filterRow}>
        {types.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.chip, selectedType === t && styles.chipActive]}
            onPress={() => setSelectedType(t)}
          >
            <Text
              style={[
                styles.chipText,
                selectedType === t && styles.chipTextActive,
              ]}
            >
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* FILTER ROW 2 – STATUS */}
      <Text style={styles.filterHeading}>Status</Text>
      <View style={styles.filterRow}>
        {statuses.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.chip, selectedStatus === s && styles.chipActive]}
            onPress={() => setSelectedStatus(s)}
          >
            <Text
              style={[
                styles.chipText,
                selectedStatus === s && styles.chipTextActive,
              ]}
            >
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* FILTER ROW 3 – YEAR */}
      <Text style={styles.filterHeading}>Year</Text>
      <View style={styles.filterRow}>
        {years.map((y) => (
          <TouchableOpacity
            key={y}
            style={[styles.chip, selectedYear === y && styles.chipActive]}
            onPress={() => setSelectedYear(y)}
          >
            <Text
              style={[
                styles.chipText,
                selectedYear === y && styles.chipTextActive,
              ]}
            >
              {y}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* DATE RANGE FILTER */}
      <Text style={styles.filterHeading}>Date Range</Text>
      <View style={styles.dateRow}>
        <View style={styles.dateBox}>
          <Icon name="calendar-today" size={18} color="#1976D2" />
          <TextInput
            placeholder="From (YYYY-MM-DD)"
            value={fromDate}
            onChangeText={setFromDate}
            style={styles.dateInput}
            placeholderTextColor="#777"
          />
        </View>

        <View style={styles.dateBox}>
          <Icon name="calendar-today" size={18} color="#1976D2" />
          <TextInput
            placeholder="To (YYYY-MM-DD)"
            value={toDate}
            onChangeText={setToDate}
            style={styles.dateInput}
            placeholderTextColor="#777"
          />
        </View>
      </View>

      {/* Result count */}
      <Text style={styles.resultCount}>
        Showing {displayedData.length} of {filteredData.length} records
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#F5F5F5" }}>
      <CustomHeader
        title="Leave History"
        onMenuPress={() => navigation.openDrawer()}
      />

      <FlatList
        data={displayedData}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        ListHeaderComponent={ListHeader}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        initialNumToRender={20}
        windowSize={10}
        maxToRenderPerBatch={20}
        removeClippedSubviews={true}
        updateCellsBatchingPeriod={50}
        ListFooterComponent={
          displayedData.length < filteredData.length ? (
            <Text style={styles.footerText}>Loading more...</Text>
          ) : filteredData.length === 0 ? (
            <Text style={styles.footerText}>No records found</Text>
          ) : (
            <Text style={styles.footerText}>All records loaded</Text>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    flexDirection: "row",
    backgroundColor: "#fff",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    elevation: 2,
    marginBottom: 12,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
  },

  filterHeading: {
    fontSize: 15,
    fontWeight: "600",
    marginTop: 10,
    marginBottom: 4,
    color: "#444",
  },

  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 6,
  },

  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#fff",
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#bbb",
  },

  chipActive: {
    backgroundColor: "#1976D2",
    borderColor: "#1976D2",
  },

  chipText: { color: "#444", fontSize: 12 },
  chipTextActive: { color: "#fff", fontWeight: "600" },

  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  dateBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
    elevation: 2,
    width: "48%",
  },

  dateInput: {
    marginLeft: 6,
    flex: 1,
  },

  card: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  typeText: { fontSize: 15, fontWeight: "600" },
  dateText: { fontSize: 12, color: "#777", marginTop: 2 },

  statusChip: {
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },

  resultCount: {
    marginTop: 6,
    marginBottom: 10,
    fontSize: 12,
    color: "#666",
  },

  footerText: {
    textAlign: "center",
    paddingVertical: 10,
    color: "#777",
    fontSize: 12,
  },
});
