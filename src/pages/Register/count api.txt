// Count Total Registered Members
app.get("/api/members/count", async (req, res) => {
    try {
        const total = await Member.countDocuments();
        res.json({ totalMembers: total });
    } catch (error) {
        res.status(500).json({ message: "Error counting members" });
    }
});